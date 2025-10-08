import { pool } from '@/lib/db';

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, description, price, stock } = body;

    if (!name || !price) {
      return new Response(
        JSON.stringify({ error: 'El nombre y el precio son obligatorios.' }),
        { status: 400 }
      );
    }

    const result = await pool.query(
      `INSERT INTO products (name, description, price, stock)
       VALUES ($1, $2, $3, $4)
       RETURNING *;`,
      [name, description, price, stock || 0]
    );

    return new Response(
      JSON.stringify({
        message: '✅ Producto creado exitosamente',
        product: result.rows[0],
      }),
      { status: 201 }
    );
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}

export async function GET() {
  try {
    const result = await pool.query('SELECT * FROM products ORDER BY id ASC;');
    return new Response(JSON.stringify(result.rows), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}
