import { Pool } from "pg";

class NotesService {
  constructor() {
    this._pool = new Pool();
  }

  async getNotes(userId) {
    const textQuery = `
    SELECT notes.* FROM notes
    LEFT JOIN collaborations ON collaborations.id = notes.id
    WHERE notes.owner = $1 OR collaborations.user_id = $1
    GROUP BY notes.id
    `;

    const query = {
      text: textQuery,
      values: [userId],
    };

    const result = await this._pool.query(query);
    return result.rows;
  }
}

export default NotesService;
