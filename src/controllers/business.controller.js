import BusinessService from "../services/business.service.js";

export default class BusinessController {
    constructor() {
        this.service = new BusinessService();
    }
    // GET /api/business
    getBusiness = async (req, res) => {
        try {
        const businesses = await this.service.getBusiness();
        res.json({ status: "success", payload: businesses });
        } catch (err) {
        res.status(500).json({ error: err.message });
        }
    };
    // GET /api/business/:bid
    getBusinessById = async (req, res) => {
        try {
        const business = await this.service.getBusinessById(req.params.bid);
        res.json({ status: "success", payload: business });
        } catch (err) {
        res.status(404).json({ error: err.message });
        }
    };
    // POST /api/business
    createBusiness = async (req, res) => {
        try {
        const business = await this.service.createBusiness(req.body);
        res.status(201).json({ status: "success", payload: business });
        } catch (err) {
        res.status(400).json({ error: err.message });
        }
    };
    // POST /api/business/:bid/product
    addProductToBusiness = async (req, res) => {
        try {
        const updatedBusiness = await this.service.addProductToBusiness(
            req.params.bid,
            req.body.productId
        );
        res.json({ status: "success", payload: updatedBusiness });
        } catch (err) {
        res.status(400).json({ error: err.message });
        }
    };
}
