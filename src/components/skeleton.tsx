import {
    HStack,
    Skeleton,
    SkeletonText,
    Stack,
  } from "@chakra-ui/react"
  
  
const SkeletonBoxLink = () => {
    return (
        // <Stack gap="6" w="24%" marginTop={3} marginBottom={5}>
        //     <Skeleton height="40vh" />
        //     <HStack width="full">
        //         <SkeletonText noOfLines={2} />
        //     </HStack>
        // </Stack>
        <Stack gap="6" maxW="xs">
        <HStack width="full">
            <SkeletonText noOfLines={2} />
        </HStack>
        <Skeleton height="200px" />
        </Stack>
    )
}

export default SkeletonBoxLink;
  