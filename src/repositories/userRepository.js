
const users = require("../models/userModel");

const findAll = () => users;

const findByEmail = (email) =>
    users.find(user => user.email === email);

const findById = (id) =>
    users.find(user => user.id === id);

const create = (user) => {
    users.push(user);
    return user;
};

const update = (id, data) => {
    const index = users.findIndex(user => user.id === id);

    if (index === -1) return null;

    users[index] = { ...users[index], ...data };
    return users[index];
};

const remove = (id) => {
    const index = users.findIndex(user => user.id === id);

    if (index === -1) return false;

    users.splice(index, 1);
    return true;
};

module.exports = {
    findAll,
    findByEmail,
    findById,
    create,
    update,
    remove
};
