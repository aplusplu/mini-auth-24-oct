const bcrypt = require("bcryptjs");

const users = [
  {
    id: 1,
    email: "user@mail.com",
    password: bcrypt.hashSync("1234", 10),
    role: "user",
  },
  {
    id: 2,
    email: "editor@mail.com",
    password: bcrypt.hashSync("1234", 10),
    role: "editor",
  },
  {
    id: 3,
    email: "admin@mail.com",
    password: bcrypt.hashSync("1234", 10),
    role: "admin",
  },
];

module.exports = users;
