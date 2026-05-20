import burgerItem from "../Models/BurgerModel.js";

const postBurgerItem = async (req, res) => {
    try {
        const postData = await burgerItem.create(req.body);
        res.status(201).json({ message: "BurgerItem has successfully Post", status: true })
        console.log("BurgerItem data has Post", postData);

    } catch (error) {
        console.log("postBurgerItem controller error: 💥", error);
        res.status(500).json({
            message: "Failed to create burger item",
            status: false
        });
    }
}

const getBurgerItem = async (req, res) => {
    try {
        const getData = await burgerItem.find();
        res.status(200).json({ message: "BurgerItem has successfully Get", status: true, data: getData })
        console.log("BurgerItem data has Get", getData);
    } catch (error) {
        console.log("getBurgerItem controller error: 💥", error);
        res.status(500).json({ message: "Failed to get burger items", status: false });
    }
}


const deleteBurgerItem = async (req, res) => {
    try {
        let { id } = req.params

        const deldata = await burgerItem.findByIdAndDelete(id)
        res.status(201).json({ message: "Burger Item Data has deleted.." })
        console.log("Burger Item Data has deleted..")

    } catch (error) {
        console.log("deleteBurgerItem controller error: 💥", error);
        res.status(500).json({ message: "Failed to Delete burger items", status: false });
    }
}

const putBurgerItem = async (req, res) => {
    try {
        const { id } = req.params
        let updatedValue = req.body
        let updatedData = await burgerItem.findByIdAndUpdate(id, updatedValue)
        res.status(201).json({ message: "Your burger Data has Updated.." })
        console.log("UpdatedBurgerItem controller error: 💥", error);


    } catch (error) {
        console.log("Update BurgerItem controller error: 💥", error);
        res.status(500).json({ message: "Failed to Update burger items", status: false });
    }
}


const DetailPageBurgerItem = async (req, res) => {
    try {
        const { id } = req.params

        let data = await burgerItem.findById(id)
        res.status(201).json({ message: "Your Detail BurgerItem  Data has Get..", data })
        console.log("Detail BurgerItem  controller error: 💥", error);


    } catch (error) {
        console.log("Detail BurgerItem   controller error: 💥", error);
        res.status(500).json({ message: "Failed to Detail BurgerItem   ", status: false });
    }
}


export {
    postBurgerItem,
    getBurgerItem,
    deleteBurgerItem,
    putBurgerItem,
    DetailPageBurgerItem
}