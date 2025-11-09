import { Box, Container, HStack, Image } from "@chakra-ui/react";
import { ColorModeButton, useColorModeValue } from "./ui/color-mode";
import logo from '../../public/animart.png';
import SearchExpand from "./search";
import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <Box 
            position={"fixed"}
            w={"100%"}
            zIndex={1}
            bg={useColorModeValue('#ffffff40', '#1E293B80')}
            style={{backdropFilter:'blur(10px)'}}
        >
            <Container 
                display={'flex'}
                justifyContent={'space-between'}
                alignItems={'center'}
                maxW={"container.md"}
                paddingY={3}
            >
                <Link to={"/"}>
                    <Image src={logo} w={100}/>
                </Link>
                <HStack>
                    {/* <IconButton bg={"brand"} size={"sm"}>
                        <LuSearch/>
                    </IconButton> */}
                    <SearchExpand/>
                    <ColorModeButton/>
                </HStack>
            </Container>
        </Box>
    )
}

export default Navbar; 