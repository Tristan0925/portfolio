import test from 'node:test';
import assert from 'node:assert/strict';
import contactHandler from '../server/contact.js';
import projectsHandler from '../server/projects.js';

function createResponse() {
  return {
    statusCode: 200,
    headers: {},
    status(code) {
      this.statusCode = code;
      return this;
    },
    setHeader(name, value) {
      this.headers[name] = value;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
}

test('projects endpoint only accepts GET requests', async () => {
  const response = createResponse();
  await projectsHandler({ method: 'POST' }, response);
  assert.equal(response.statusCode, 405);
  assert.equal(response.headers.Allow, 'GET');
});

test('contact endpoint rejects invalid input before database access', async () => {
  const response = createResponse();
  await contactHandler({ method: 'POST', body: { name: '', consent: false } }, response);
  assert.equal(response.statusCode, 400);
});

test('contact endpoint only accepts POST requests', async () => {
  const response = createResponse();
  await contactHandler({ method: 'GET' }, response);
  assert.equal(response.statusCode, 405);
  assert.equal(response.headers.Allow, 'POST');
});
