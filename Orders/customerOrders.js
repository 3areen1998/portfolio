const getAllOrders = async (requestAnimationFrame, res) => {
    let x = ordersRepository.getAllOrders();
    res.json(x);
};


module.exports.getAllOrders = getAllOrders;


const addNewCustomer = async (FirstName, FamilyName,) => {
    let x = ordersRepository.addNewCustomer();
    res.json(x);
};


module.exports.addNewCustomer = addNewCustomer;