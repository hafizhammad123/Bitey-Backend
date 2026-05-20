import pizzaitem from "../Models/PizzaModal.js";


const postPizzaItem = async (req, res) => {
    try {
        const postData = await pizzaitem.create(req.body);
        res.status(201).json({ message: "PizzaItem has successfully Post", status: true })
        console.log("PizzaItem data has Post", postData);

    } catch (error) {
        console.log("postPizzaItem controller error: 💥", error);
        res.status(500).json({
            message: "Failed to create pizza item",
            status: false
        });
    }
}

const getPizzaItem = async (req, res) => {
    try {
        const getData = await pizzaitem.find();
        res.status(200).json({ message: "PizzaItem has successfully Get", status: true, data: getData })
        console.log("PizzaItem data has Get", getData);
    } catch (error) {
        console.log("getPizzaItem controller error: 💥", error);
        res.status(500).json({ message: "Failed to get pizza items", status: false });
    }
}


const deletePizzaItem = async (req, res) => {
    try {
        let { id } = req.params

        const deldata = await pizzaitem.findByIdAndDelete(id)
        res.status(201).json({ message: "Pizza Item Data has deleted.." })
        console.log("Pizza Item Data has deleted..")

    } catch (error) {
        console.log("deletePizzaItem controller error: 💥", error);
        res.status(500).json({ message: "Failed to Delete pizza items", status: false });
    }
}

const putPizzaItem = async (req, res) => {
    try {
        const { id } = req.params
        let updatedValue = req.body
        let updatedData = await pizzaitem.findByIdAndUpdate(id, updatedValue)
        res.status(201).json({ message: "Your PizzaItem Data has Updated.." })
        console.log("UpdatedPizzaItem controller error: 💥", error);


    } catch (error) {
        console.log("Update PizzaItem   controller error: 💥", error);
        res.status(500).json({ message: "Failed to Update PizzaItem  ", status: false });
    }
}


const DetailPagePizzaItem = async (req, res) => {
    try {
        const { id } = req.params

        let data = await pizzaitem.findById(id)
        res.status(201).json({ message: "Your Detail PizzaItem  Data has Get..", data })
        console.log("Detail PizzaItem  controller error: 💥", error);


    } catch (error) {
        console.log("Detail PizzaItem   controller error: 💥", error);
        res.status(500).json({ message: "Failed to Detail PizzaItem   ", status: false });
    }
}

export {
    postPizzaItem,
    getPizzaItem,
    deletePizzaItem,
    putPizzaItem,
    DetailPagePizzaItem
}