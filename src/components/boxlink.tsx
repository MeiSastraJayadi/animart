import { Box, Image, Text, Progress, LinkBox, LinkOverlay } from "@chakra-ui/react"
import { Link } from "react-router-dom";
import type { AnimeShortData } from "../features/animeSlice";

const BoxLink = ( { id, image, score, title } : AnimeShortData ) => {
    return (
        <Box w={{base:"30%", md:"24%"}} marginTop={3} marginBottom={5}>
            <LinkBox >
                <Image src={image} w="100%" h={"40vh"} rounded={"xl"}/>
                <Text marginTop={3} fontWeight={"bold"} fontSize={"lg"}>
                    <LinkOverlay asChild>
                        <Link  to={`/${id}`}>
                            {title}
                        </Link>
                    </LinkOverlay>
                </Text>
                <Text marginTop={1} color="text" fontSize={"sm"}>
                    Score: {score}/10
                </Text>
                <Progress.Root maxW="240px" value={score * 10}>
                    <Progress.Track>
                        <Progress.Range bg={"brand"} />
                    </Progress.Track>
                </Progress.Root>
            </LinkBox>
        </Box>
    )
}

export default BoxLink; 