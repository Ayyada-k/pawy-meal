import { Pool } from "pg";

const pool = new Pool({
  host: "localhost",
  user: "postgres",
  password: "therock",
  database: "Pawy_Meals",
  port: 5432,
});

// GET request handler for fetching customer info
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const email = searchParams.get('email');

  try {
    const query = `
      SELECT c.*, p.name as pet_name, p.breed, p.age
      FROM Customer c
      LEFT JOIN Pet p ON c.customer_id = p.customer_id
      WHERE c.email = $1
    `;
    
    const { rows } = await pool.query(query, [email]);

    if (rows.length === 0) {
      return new Response(JSON.stringify({
        success: false,
        message: "Customer not found"
      }), {
        headers: { "Content-Type": "application/json" },
        status: 404
      });
    }

    return new Response(JSON.stringify({
      success: true,
      customer: rows[0]
    }), {
      headers: { "Content-Type": "application/json" },
      status: 200
    });

  } catch (error) {
    console.error("Error fetching customer:", error);
    return new Response(JSON.stringify({
      success: false,
      message: "Internal server error"
    }), {
      headers: { "Content-Type": "application/json" },
      status: 500
    });
  }
}

// POST request handler for creating customer
export async function POST(request) {
  try {
    const data = await request.json();
    console.log("Received customer data:", data); // Debug log

    // Validate required fields
    if (!data.email || !data.name || !data.mobileNumber || !data.password) {
      return new Response(JSON.stringify({
        success: false,
        message: "Missing required fields: name, email, mobileNumber, and password are required"
      }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }

    // First check if email already exists
    const checkQuery = `
      SELECT customer_id FROM customer 
      WHERE email = $1;
    `;

    const checkResult = await pool.query(checkQuery, [data.email]);
    if (checkResult.rows.length > 0) {
      return new Response(JSON.stringify({
        success: false,
        message: "Email already registered"
      }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }

    // If email doesn't exist, create new customer
    const insertQuery = `
      INSERT INTO customer 
      (name, mobile_no, password, email, address, zipcode, city)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *;
    `;

    const values = [
      data.name,
      data.mobileNumber,  // Frontend sends mobileNumber
      data.password,
      data.email,
      data.address || '',
      data.zipCode || '', // Frontend sends zipCode
      data.city || ''
    ];

    console.log("Insert values:", values); // Debug log

    const { rows } = await pool.query(insertQuery, values);

    return new Response(JSON.stringify({
      success: true,
      customer: rows[0],
      message: "Customer created successfully"
    }), {
      status: 201,
      headers: { "Content-Type": "application/json" }
    });

  } catch (error) {
    console.error("Create Customer Error:", {
      message: error.message,
      stack: error.stack,
      detail: error.detail
    });

    return new Response(JSON.stringify({
      success: false,
      message: error.message || "Failed to create customer",
      detail: error.detail || "No additional details"
    }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}

// Updated PUT method with correct lowercase table name
export async function PUT(request) {
  try {
    const data = await request.json();
    console.log("Updating customer data:", data); // Debug log

    const query = `
      UPDATE customer
      SET 
        name = $1,
        mobile_no = $2,
        address = $3,
        zipcode = $4,
        city = $5
      WHERE customer_id = $6
      RETURNING *;
    `;

    const values = [
      data.name,
      data.mobile_no,
      data.address,
      data.zipcode,
      data.city,
      data.customer_id
    ];

    console.log("Executing query with values:", values); // Debug log

    const { rows } = await pool.query(query, values);

    if (rows.length === 0) {
      return new Response(JSON.stringify({
        success: false,
        message: "Customer not found"
      }), {
        status: 404,
        headers: { "Content-Type": "application/json" }
      });
    }

    return new Response(JSON.stringify({
      success: true,
      customer: rows[0],
      message: "Customer updated successfully"
    }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });

  } catch (error) {
    console.error("Update Error:", error);
    return new Response(JSON.stringify({
      success: false,
      message: error.message || "Failed to update customer"
    }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}