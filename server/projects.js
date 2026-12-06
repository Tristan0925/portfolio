import { getPool, reportDatabaseError } from './db.js';

export default async function projectsHandler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  try {
    const { rows } = await getPool().query(
      `SELECT id, title, project_type, description, image_class
       FROM projects
       ORDER BY display_order, id`,
    );

    return res.status(200).json({
      projects: rows.map((project) => ({
        number: project.id,
        title: project.title,
        type: project.project_type,
        description: project.description,
        image: project.image_class,
      })),
    });
  } catch (error) {
    return reportDatabaseError(res, error, 'Loading portfolio projects');
  }
}
