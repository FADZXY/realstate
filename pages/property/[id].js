import { Box, Flex, Spacer, Text, Avatar } from '@chakra-ui/react';
import { FaBed, FaBath } from 'react-icons/fa';
import { BsGridFill } from 'react-icons/bs';
import millify from 'millify';
import { GoVerified } from 'react-icons/go';
import Image from 'next/image'; 
import { fetchApi, baseUrl } from '../../utils/fetchApi';
import { useState } from 'react';
import defaultHouse from '../../assets/images/house.jpg'; 
const PropertyDetails = ({ propertyDetails: { price, rentFrequency, rooms, title, baths, area, agency, isVerified, description, type, purpose, furnishingStatus, amenities, photos } }) => {
    
    // THE FAILSAFE: If the property's photo is broken or missing, it defaults to a beautiful backup villa.
    const coverImage = photos?.[0]?.url || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80';

    return (
        <Box maxWidth="1000px" margin="auto" p="4">
            
            <Box w="full" overflow="hidden" borderRadius="xl" mb="6">
                 <Image 
                    src={coverImage} 
                    width={1000} 
                    height={400} 
                    style={{ objectFit: 'cover', width: '100%', height: '400px' }} 
                    alt="property cover" 
                 />
                 <Flex paddingTop="2" alignItems="center" justifyContent="space-between">
                    <Flex alignItems="center">  
                        <Box paddingRight="3" color="green.400">{isVerified && <GoVerified/>}</Box>
                    </Flex>
                    <Text fontWeight="bold" fontSize="lg">AED {millify(price)}{rentFrequency&& `/${rentFrequency}`}</Text>
                </Flex>
                <Box>   
                    <Avatar size="sm" src={agency?.logo?.url}></Avatar>
                </Box>
                <Flex alignItems="center" p="1" justifyContent="space-between" w="250px" color="blue.400">
                    {rooms} <FaBed/> | {baths} <FaBath/> | {millify(area)} sqft <BsGridFill/>
                </Flex>
                <Text fontSize="lg">
                    {title.length>30?`${title.substring(0,30)}...`:title}
                </Text>
            </Box>
            
            {/* The layout for the text, price, and amenities goes right below here! */}

        </Box>
    );
};

export default PropertyDetails;

export async function getServerSideProps({ params: { id } }) {
    const data = await fetchApi(`${baseUrl}/properties/detail?externalID=${id}`);
    
    return {
        props: {
            propertyDetails: data
        }
    };
}