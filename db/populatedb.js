#! /usr/bin/env node
require("dotenv").config();

const { Client } = require("pg");

const SQL = `
ALTER TABLE messages
ALTER COLUMN username TYPE varchar(255),
ALTER COLUMN username SET NOT NULL,
ALTER COLUMN text SET NOT NULL,
ALTER COLUMN added TYPE timestamptz,
ALTER COLUMN added SET NOT NULL;

INSERT INTO messages (username, text, added)
VALUES
  ('Amando', 'Hi there!', NOW()),
  ('Charles', 'Hello World!', NOW());
`;

async function main() {
  console.log("seeding...");
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("done");
}

main();
