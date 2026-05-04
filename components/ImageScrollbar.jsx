import { Box, Flex } from '@chakra-ui/react';
import Image from 'next/image';

export default function ImageScrollbar({ data }) {
  return (
    // We use a native Flexbox scroll container. It is smooth, responsive, and won't crash.
    <Flex overflowX="auto" p="2" gap="4" css={{ '&::-webkit-scrollbar': { display: 'none' } }}>
      {data.map((item) => (
        <Box key={item.id} width={{ base: "300px", md: "800px" }} flexShrink={0} overflow="hidden">
          <Image 
            alt="property photo" // This fixes the missing "alt" warning!
            src={item.url} 
            width={1000} 
            height={500} 
            style={{ objectFit: 'cover', borderRadius: '10px' }} 
          />
        </Box>
      ))}
    </Flex>
  );
}