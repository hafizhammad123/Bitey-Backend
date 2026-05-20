import PizzaSandwich from "../Models/PizzaSandwich.js";


const postPizzaSandwich = async (req, res) => {
    try {
        const postData = await PizzaSandwich.create(req.body);
        res.status(201).json({ message: "PizzaSandwich has successfully Post", status: true })
        console.log("PizzaSandwich data has Post", postData);

    } catch (error) {
        console.log("postPizzaSandwich controller error: 💥", error);
        res.status(500).json({
            message: "Failed to create pizza sandwich",
            status: false
        });
    }
}

const getPizzaSandwich = async (req, res) => {
    try {
        const getData = await PizzaSandwich.find();
        res.status(200).json({ message: "PizzaSandwich has successfully Get", status: true, data: getData })
        console.log("PizzaSandwich data has Get", getData);
    } catch (error) {
        console.log("getPizzaSandwich controller error: 💥", error);
        res.status(500).json({ message: "Failed to get pizza sandwiches", status: false });
    }
}


const deletePizzaSandwich = async (req, res) => {
    try {
        let { id } = req.params

        const deldata = await PizzaSandwich.findByIdAndDelete(id)
        res.status(201).json({ message: "PizzaSandwich Data has deleted.." })
        console.log("PizzaSandwich Data has deleted..")

    } catch (error) {
        console.log("deletePizzaSandwich controller error: 💥", error);
        res.status(500).json({ message: "Failed to Delete pizza sandwiches", status: false });
    }
}

const putPizzaSandwichItem = async (req, res) => {
    try {
        const { id } = req.params
        let updatedValue = req.body
        let updatedData = await PizzaSandwich.findByIdAndUpdate(id, updatedValue)
        res.status(201).json({ message: "Your PizzaSandwichItem Data has Updated.." })
        console.log("UpdatedPizzaSandwichItem controller error: 💥", error);


    } catch (error) {
        console.log("Update PizzaSandwichItem   controller error: 💥", error);
        res.status(500).json({ message: "Failed to Update PizzaSandwichItem  ", status: false });
    }
}

const DetailPagePizzaSandwichItem = async (req, res) => {
    try {
        const { id } = req.params

        let data = await PizzaSandwich.findById(id)
        res.status(201).json({ message: "Your Detail PizzaSandwichItem  Data has Get..", data })
        console.log("Detail PizzaSandwichItem  controller error: 💥", error);


    } catch (error) {
        console.log("Detail PizzaSandwichItem   controller error: 💥", error);
        res.status(500).json({ message: "Failed to Detail PizzaSandwichItem   ", status: false });
    }
}


export {
    deletePizzaSandwich, getPizzaSandwich, postPizzaSandwich, putPizzaSandwichItem,DetailPagePizzaSandwichItem
};
