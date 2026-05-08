const FilterRepository = require('../repositories/filter.repository');

class FilterService {
    //create filter
    static async create(filterData) {
        const { categoryId, filterName, filterValue } = filterData;
        if (!categoryId || !filterName || !filterValue ) {
            throw new Error("id, name, value are requied");
        }
        if (!Array.isArray(filterValue) || filterValue.length === 0) {
            throw new Error("filterValue must be a non-empty array");
        }
        const existing = await FilterRepository.findByFilter(
            categoryId,
            filterName
        );
        if (existing) {
            throw new Error("filter already existing");
        }
        return await FilterRepository.createFilter(
            filterData
        );
    }
    //get all filter
    static async getAllFilter() {
        const filter = await FilterRepository.findFilters();
        if (filter.length === 0) {
            throw new Error("no filters found");
        }
        return { filter };
    }
    //get filter by id
    static async getById(filterId) {
        const filter = await FilterRepository.findById(
            filterId
        );
        if (!filter) {
            throw new Error("no filter found");
        }
        return { filter };
    }
    //get filter by category id
    static async getFiltersByCategory(categoryId) {
        const filter = await FilterRepository.findCategoryId(
            categoryId
        );
        if (filter.length === 0) {
            throw new Error("no filter found");
        }
        return { filter };
    }
    //updte filter
    static async updateByFilter(filterId, filterData) {
        const filter = await FilterRepository.findById(
            filterId
        );
        if (!filter) {
            throw new Error("filter not found");
        }
        await FilterRepository.updateById(
            filterId,
            filterData
        );
        const updateFilter = await FilterRepository.findById(
            filterId
        );
        return { updateFilter };
    }
    //delete filter
    static async deleteByFilter(filterId) {
        const filter = await FilterRepository.deleteById(
            filterId
        );
        if (!filter) {
            throw new Error("filter not found");
        }
        return { filter };
    }
}

module.exports = FilterService;