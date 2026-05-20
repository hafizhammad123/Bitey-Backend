import bbqItem from "../Models/BbqModal.js";

const postBbqItem = async (req, res) => {
    try {
        const postData = await bbqItem.create(req.body);
        res.status(201).json({ message: "BbqItem has successfully Post", status: true })
        console.log("BbqItem data has Post", postData);

    } catch (error) {
        console.log("postBbqItem controller error: 💥", error);
        res.status(500).json({
            message: "Failed to create bbq item",
            status: false
        });
    }
}

const getBbqItem = async (req, res) => {
    try {
        const getData = await bbqItem.find();
        res.status(200).json({ message: "BbqItem has successfully Get", status: true, data: getData })
        console.log("BbqItem data has Get", getData);
    } catch (error) {
        console.log("getBbqItem controller error: 💥", error);
        res.status(500).json({ message: "Failed to get bbq items", status: false });
    }
}


const deleteBbqItem = async (req, res) => {
    try {
        let { id } = req.params

        const deldata = await bbqItem.findByIdAndDelete(id)
        res.status(201).json({ message: "Bbq Item Data has deleted.." })
        console.log("Bbq Item Data has deleted..")

    } catch (error) {
        console.log("deleteBbqItem controller error: 💥", error);
        res.status(500).json({ message: "Failed to Delete bbq items", status: false });
    }
}

const putBbqItem = async (req, res) => {
    try {
        const { id } = req.params
        let updatedValue = req.body
        let updatedData = await bbqItem.findByIdAndUpdate(id ,updatedValue )
        res.status(201).json({message :"Your Bbq Data has Updated.."})
        console.log("UpdatedBbqItem controller error: 💥", error);
        

    } catch (error) {
        console.log("Update BbqItem controller error: 💥", error);
        res.status(500).json({ message: "Failed to Update bbq items", status: false });
    }
}

const DetailPageBbqItem = async (req, res) => {
    try {
        const { id } = req.params

        let data = await bbqItem.findById(id)
        res.status(201).json({ message: "Your Detail BbqItem  Data has Get..", data })
        console.log("Detail BbqItem  controller error: 💥", error);


    } catch (error) {
        console.log("Detail BbqItem   controller error: 💥", error);
        res.status(500).json({ message: "Failed to Detail BbqItem   ", status: false });
    }
}


export {
    postBbqItem,
    getBbqItem,
    deleteBbqItem,
    putBbqItem,
    DetailPageBbqItem
}