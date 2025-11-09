import BoxLink from "../components/boxlink";
import { Box, LinkOverlay, Container, Flex, Image, Text, Progress, ButtonGroup, IconButton, Pagination, Spinner, LinkBox, EmptyState, VStack } from "@chakra-ui/react"
import { useAppDispatch, useAppSelector } from "../store";
import { useEffect } from "react";
import { changePage, changePageError, clearList, fetchAnimeList, fetchTopAnime, type AnimeShortData } from "../features/animeSlice";
import { Link } from "react-router-dom";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";
import axios from "axios";
import { LuFrown } from "react-icons/lu";

const Home = () => {

    const dispatch = useAppDispatch(); 
    const { list, loading, error, top, loadingTop, errorTop, totalList, countPerPage, currentPage, query } = useAppSelector((state) => state.anime);

    const onPageChange = async (page : number) => {
        dispatch(clearList()); 
        try {
            let res = await axios.get(`https://api.jikan.moe/v4/anime?page=${page}`)

            if (query !== '') {
                res = await axios.get(`https://api.jikan.moe/v4/anime?page=${page}&q=${query}`)
            }

            if (res.status != 200) {
                throw new Error("Failed to feth anime");
            }

            const data : [] = res.data.data
            const animeData : AnimeShortData[] = data.map((value : any) => {
                return {
                    id: value.mal_id,
                    image: value.images.jpg.large_image_url, 
                    score: value.score, 
                    title: value.title
                }
            })
            const nextPage : boolean = res.data.pagination.has_next_page;
            dispatch(changePage({
                currentPage: page,
                newList: animeData, 
                nextPage: nextPage
            }))
        } catch(e) {
            dispatch(changePageError({error:`Error : ${e}`}))
        }
    }

    useEffect(() => {
        dispatch(fetchAnimeList(''))
        dispatch(fetchTopAnime())
    }, [dispatch])


    return (
        <Box w={"100%"} minHeight={"100vh"} paddingTop={24}>
            { (query === '') && 
            <Container
                display={"flex"}
                alignItems={"start"}
                justifyContent={"start"}
                flexDirection={{base:"column", md:"row", lg:"row"}}
            >
                { loadingTop && <Box display={"flex"} alignItems={"center"} justifyContent={"center"} w={"100%"} h={"100vh"}>
                        <Spinner color={"brand"} size={"xl"}/>
                    </Box> }
                { errorTop && (top.length == 0) && <h1>Wrong.....</h1> }
                {(!loadingTop && (!errorTop || (top.length > 0)) ) &&
                    <>
                    <Box w={{ sm:"100%", md:"29%", lg:"29%"}}>
                        <LinkBox>
                            <Image src={top[0].image} w={"100%"} h={{ sm:"40vh", md:"70vh", lg:"70vh" }} rounded={"xl"}/>
                            <Text marginTop={3} fontWeight={"bold"} fontSize={"lg"}>
                                <LinkOverlay asChild>
                                    <Link  to={`/${top[0].id}`}>
                                        {top[0].title}
                                    </Link>
                                </LinkOverlay>
                            </Text>
                            <Text marginTop={1} color="text" fontSize={"sm"}>
                                Score: {top[0].score}/10
                            </Text>
                            <Progress.Root maxW="240px" value={top[0].score * 10}>
                                <Progress.Track>
                                    <Progress.Range bg={"brand"} />
                                </Progress.Track>
                            </Progress.Root>
                        </LinkBox>
                    </Box>
                    <Flex direction={"column"} w={{ sm:"100%", md:"40%", lg:"40%"}} h={"100%"} marginX={"1%"} justifyContent={"space-between"}>
                        <Box w="100%" marginTop={{base:10, md:0, lg:0}}>
                            <LinkBox>
                                <Image src={top[1].image} w="100%" h="29vh" rounded={"xl"}/>
                                <Text marginTop={3} fontWeight={"bold"} fontSize={"lg"}>
                                    <LinkOverlay asChild>
                                        <Link  to={`/${top[1].id}`}>
                                            {top[1].title}
                                        </Link>
                                    </LinkOverlay>
                                </Text>
                                <Text marginTop={1} color="text" fontSize={"sm"}>
                                    Score: {top[1].score}/10
                                </Text>
                                <Progress.Root maxW="240px" value={top[1].score * 10}>
                                    <Progress.Track>
                                        <Progress.Range bg={"brand"} />
                                    </Progress.Track>
                                </Progress.Root>
                            </LinkBox>
                        </Box>
                        <Box w="100%" marginTop={{base:10, md:3, lg:3}}>
                            <LinkBox>
                                <Image src={top[2].image} w="100%" h="29vh" rounded={"xl"}/>
                                <Text marginTop={3} fontWeight={"bold"} fontSize={"lg"}>
                                    <LinkOverlay asChild>
                                        <Link  to={`/${top[2].id}`}>
                                            {top[2].title}
                                        </Link>
                                    </LinkOverlay>
                                </Text>
                                <Text marginTop={1} color="text" fontSize={"sm"}>
                                    Score: {top[2].score}/10
                                </Text>
                                <Progress.Root maxW="240px" value={top[2].score * 10}>
                                    <Progress.Track>
                                        <Progress.Range bg={"brand"} />
                                    </Progress.Track>
                                </Progress.Root>
                            </LinkBox>
                        </Box>
                    </Flex>
                    <Box w={{ sm:"100%", md:"29%", lg:"29%"}} marginTop={{base:10, md:0, lg:0}}>
                        <LinkBox>
                            <Image src={top[3].image} w={"100%"} h={{ sm:"40vh", md:"70vh", lg:"70vh" }} rounded={"xl"}/>
                            <Text marginTop={3} fontWeight={"bold"} fontSize={"lg"}>
                                <LinkOverlay asChild>
                                    <Link  to={`/${top[3].id}`}>
                                        {top[3].title}
                                    </Link>
                                </LinkOverlay>
                            </Text>
                            <Text marginTop={1} color="text" fontSize={"sm"}>
                                Score: {top[3].score}/10
                            </Text>
                            <Progress.Root maxW="240px" value={top[3].score * 10}>
                                <Progress.Track>
                                    <Progress.Range bg={"brand"} />
                                </Progress.Track>
                            </Progress.Root>
                        </LinkBox>
                    </Box>
                    </> 
                }
                
            </Container>
            }
            <Container marginTop={ query === '' ? 12 : 0} marginBottom={20}>
                <Text fontSize="xl" fontWeight={"bold"} marginLeft={2}>
                    { (query === '') && 'All Anime' }
                    { (query !== '') && 'Search Results' }
                </Text>
                <Flex w={"100%"} minH={"40vh"} gap={{base:"3.333333%", md:"1%", lg:"1%"}} justifyContent={"start"} alignItems={"start"} flexWrap={"wrap"}>
                    { loading && <Box display={"flex"} alignContent={"center"} alignItems={"center"} justifyContent={"center"} w={"100%"} h={"100vh"}>
                        <Spinner color={"brand"} size={"xl"}/>
                    </Box> }
                    { (!loading && (!error || (list.length > 0))) && 
                    <>
                        {
                            list.map((value : AnimeShortData) => {
                                return (
                                    <BoxLink key={`box-link-${value.id}`} id={value.id} image={value.image} title={value.title} score={value.score}/>
                                )
                            })
                        }
                    </> 
                    }
                    {
                        (!loading && !error && (list.length == 0) && 
                            <EmptyState.Root size={"lg"}>
                                <EmptyState.Content>
                                <EmptyState.Indicator color={"brand"}>
                                    <LuFrown/>
                                </EmptyState.Indicator>
                                <VStack textAlign="center">
                                    <EmptyState.Title>No Data</EmptyState.Title>
                                    <EmptyState.Description>
                                    There is are anime based on your query
                                    </EmptyState.Description>
                                </VStack>
                                </EmptyState.Content>
                            </EmptyState.Root>
                        )
                    }
                    
                </Flex>
                <Flex justifyContent={"center"} w={"100%"} marginTop={10}>
                    {(totalList > 0) && 
                    <Pagination.Root
                        count={totalList}
                        pageSize={countPerPage}
                        page={currentPage}
                        onPageChange={(e) => onPageChange(e.page)}
                    >
                        <ButtonGroup variant="ghost" size="sm">
                        <Pagination.PrevTrigger asChild>
                            <IconButton _hover={{bg : "brand"}}>
                                <HiChevronLeft />
                            </IconButton>
                        </Pagination.PrevTrigger>
                
                        <Pagination.Items
                            render={(page) => (
                            <IconButton _hover={{ bg : "brand" }} variant={{ sm: "ghost", _selected: "outline" }}>
                                {page.value}
                            </IconButton>
                            )}
                        />
                
                        <Pagination.NextTrigger asChild>
                            <IconButton _hover={{ bg : "brand"}}>
                                <HiChevronRight />
                            </IconButton>
                        </Pagination.NextTrigger>
                        </ButtonGroup>
                    </Pagination.Root>
                    }
                </Flex>
            </Container>
        </Box>
    )
}

export default Home; 