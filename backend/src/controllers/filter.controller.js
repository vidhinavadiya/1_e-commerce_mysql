const FilterService = require('../services/filter.service');

class FilterController {
    //create filter
    static async createFilter(req, res) {
        try {
            const filterData = req.body;
            const filter = await FilterService.create(
                filterData
            );
            return await res.status(201).json({
                success: true,
                message: 'filter created successfully',
                filter
            });
        } catch (error) {
            console.error(error);
            return await res.status(400).json({
                success: false,
                error: error.message
            });
        }
    }
    //get all filter
    static async getAllFilters(req, res) {
        try {
            const filter = await FilterService.getAllFilter();
            return await res.status(200).json({
                success: true,
                message: 'all filter fetched successfully',
                filter
            });
        } catch (error) {
            console.error(error);
            return await res.status(400).json({
                success: false,
                error: error.message
            });
        }
    }
    //get by id filter
    static async getFilterById(req, res) {
        try {
            const filterId = req.params.id;
            const filter = await FilterService.getById(
                filterId
            );
            return await res.status(200).json({
                success: true,
                message: 'filter fetched successfully',
                filter
            });
        } catch (error) {
            console.error(error);
            return await res.status(400).json({
                success: false,
                error: error.message
            });
        }
    }
    //get filter by category id
    static async getFilterByCategory(req, res) {
        try {
            const categoryId = req.params.id;
            const filter = await FilterService.getFiltersByCategory(
                categoryId
            );
            return await res.status(200).json({
                success: true,
                message: 'filters fetched successfully',
                filter
            });
        } catch (error) {
            console.error(error);
            return await res.status(400).json({
                success: false,
                error: error.message
            });
        }
    }
    //update filter
    static async update(req, res) {
        try {
            const filterId = req.params.id;
            const filterData = req.body;
            const filter = await FilterService.updateByFilter(
                filterId,
                filterData
            );
            return await res.status(200).json({
                success: true,
                message: 'filter updated successfully',
                filter
            });
        } catch (error) {
            console.error(error);
            return await res.status(400).json({
                success: false,
                error: error.message
            });
        }
    }
    //delete filter
    static async delete(req, res) {
        try {
            const filterId = req.params.id;
            const filter = await FilterService.deleteByFilter(
                filterId
            );
            return await res.status(200).json({
                success: true,
                message: 'filter delete successfully',
                filter
            });
        } catch (error) {
            console.error(error);
            return await res.status(400).json({
                success: false,
                error: error.message
            });
        }
    }
}

module.exports = FilterController;