import pizzaSfItem from "../Models/PizaaSfModel.js";


const postPizzaSfItem = async (req, res) => {
    try {
        const postData = await pizzaSfItem.create(req.body);
        res.status(201).json({ message: "PizzaSfItem has successfully Post", status: true })
        console.log("PizzaSfItem data has Post", postData);

    } catch (error) {
        console.log("postPizzaSfItem controller error: 💥", error);
        res.status(500).json({
            message: "Failed to create pizza sf item",
            status: false
        });
    }
}


const getPizzaSfItem = async (req, res) => {
    try {
        const getData = await pizzaSfItem.find();
        res.status(200).json({ message: "PizzaSfItem   has successfully Get", status: true, data: getData })
        console.log("PizzaSfItem data has Get", getData);
    } catch (error) {
        console.log("getPizzaSfItem controller error: 💥", error);
        res.status(500).json({ message: "Failed to get pizza sf items", status: false });
    }
}

const delPizzaSfItem = async (req, res) => {
    try {
        let { id } = req.params

        const deldata = await pizzaSfItem.findByIdAndDelete(id)
        res.status(201).json({ message: "PizzaSf Item Data has deleted.." })
        console.log("PizzaSf Item Data has deleted..")

    } catch (error) {
        console.log("delPizzaSfItem controller error: 💥", error);
        res.status(500).json({ message: "Failed to Delete pizza sf items", status: false });
    }
}

const DetailPagePizzaSfItem = async (req, res) => {
    try {
        const { id } = req.params

        let data = await pizzaSfItem.findById(id)
        res.status(201).json({ message: "Your Detail PizzaSfItem  Data has Get..", data })
        console.log("Detail PizzaSfItem  controller error: 💥", error);


    } catch (error) {
        console.log("Detail PizzaSfItem   controller error: 💥", error);
        res.status(500).json({ message: "Failed to Detail PizzaSfItem   ", status: false });
    }
}

export {
    postPizzaSfItem,
    getPizzaSfItem,
    delPizzaSfItem,
    DetailPagePizzaSfItem
}