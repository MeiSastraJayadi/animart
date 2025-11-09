"use client"

import { useEffect, useState } from "react"
import { HStack, Input, IconButton, Box, useBreakpointValue } from "@chakra-ui/react"
import { motion } from "framer-motion"
import { LuSearch } from "react-icons/lu"
import { useAppDispatch, useAppSelector } from "../store"
import { changeQuery, fetchAnimeList } from "../features/animeSlice"

const MotionBox = motion(Box)

const SearchExpand = () => {
    const [isHovered, setIsHovered] = useState(false)
    const dispatch = useAppDispatch(); 
    const { query } = useAppSelector((state) => state.anime);
    const [queryState, setQueryState] = useState<string>(query)


    const inputOnChange = (q : string) => {
        setQueryState(q)
    }

    const isMobile = useBreakpointValue({ base: true, md: false });

    const expanded = isMobile || isHovered;

    useEffect(() => {
        const timer = setTimeout(() => {
          dispatch(fetchAnimeList(queryState))
          dispatch(changeQuery({ query : queryState }))
        }, 500)
    
        return () => clearTimeout(timer)
    }, [queryState, dispatch])


    return (
        <MotionBox
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        display="flex"
        alignItems="center"
        bg="brand"
        borderRadius={"sm"}
        animate={{
            width: expanded ? 200 : 38,
            transition: {
            type: "spring",
            stiffness: 120,
            damping: 15,
            },
        }}
        overflow="hidden"
        boxShadow="md"
        >
        <HStack w="full" gap={0}>
            <IconButton
            aria-label="Search"
            bg="brand"
            color="text"
            size={"sm"}
            _hover={{ bg: "transparent" }}
            _active={{ bg: "transparent" }}
            >
                <LuSearch/>
            </IconButton>

            <Input
            placeholder="Search..."
            color="text"
            border={"none"}
            _placeholder={{ color: "text.800" }}
            w={expanded ? "full" : 0}
            opacity={expanded ? 1 : 0}
            transition="all 0.3s ease"
            fontSize={"sm"}
            cursor="text"
            size={"sm"}
            paddingTop={0}
            paddingLeft={2}
            outline={"none"}
            value={queryState}
            onChange={(e) => inputOnChange(e.target.value)}
            />
        </HStack>
        </MotionBox>
    )
}


export default SearchExpand;