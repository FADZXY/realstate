import { useState } from "react";
import { Flex, Select, Box } from "@chakra-ui/react";
import { useRouter } from 'next/router';
import { filterData, getFilterValues } from "../utils/filterData";

const SearchFilters = () => {
    // 1. Initialize state with your actual filter data array
    const [filters] = useState(filterData);
    
    // 2. Initialize the router
    const router = useRouter();

    const searchProperties = (filterValues) => {
        // 3. Use the correct router property
        const path = router.pathname;
        const { query } = router;
        const values = getFilterValues(filterValues);

        values.forEach((item) => {
            // Safety check: only update the URL if a valid value is selected
            if(item.value && filterValues?.[item.name]) {
                query[item.name] = item.value;
            }
        });

        router.push({ pathname: path, query });
    };

    return (
        <Flex bg="gray.100" p="4" justifyContent="center" flexWrap="wrap">
            {filters.map((filter) => (
                <Box key={filter.queryName} p="2">
                    <Select 
                        placeholder={filter.placeholder} 
                        w="fit-content"
                        p="2"
                        onChange={(e) => searchProperties({ [filter.queryName]: e.target.value })}
                    >
                         {filter?.items?.map((item) => (
                            <option value={item.value} key={item.value}>
                                {item.name}
                            </option>
                        ))}
                    </Select>
                </Box>
            ))}
        </Flex>
    );
};

export default SearchFilters;