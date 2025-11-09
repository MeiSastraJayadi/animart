import { Link, useParams } from "react-router-dom";
import {
    Box,
    Container,
    Image,
    Spinner,
    Heading,
    Text,
    HStack,
    Progress,
    Stat,
    Tag,
    Button
} from "@chakra-ui/react"
import axios from "axios";
import { useEffect, useState } from "react";
import { RiArrowLeftCircleFill } from "react-icons/ri";

interface DetailAnime {
    title: string; 
    image: string; 
    description: string; 
    score: number; 
    favorites: number; 
    genre: string[]; 
    producers: string[]; 
    studios: string[]; 
}


const Detail = () => {
    const { id } = useParams<{id : string}>()
    const [detail, setDetail] = useState<DetailAnime|null>(null);
    const [loading, setLoading] = useState<boolean>(true); 
    const [error, setError] = useState<string|null>(null); 

    const fetchData = async () => {
        try {
            let res = await axios.get(`https://api.jikan.moe/v4/anime/${id}/full`)
            if (res.status !== 200) {
                throw new Error("Failed to fetch anime data")
            }
            let data = res.data.data;
            let animeData : DetailAnime = {
                title: data.title, 
                image: data.images.jpg.large_image_url, 
                description: data.synopsis, 
                score: data.score, 
                favorites: data.favorites, 
                genre: [], 
                producers: [], 
                studios: []
            } 
            animeData.genre = data.genres.map((value : any) => {
                return value.name.toLowerCase()
                    .split(" ")
                    .map((word : any) => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(" ")
            })

            animeData.producers = data.producers.map((value : any) => {
                return value.name.toLowerCase()
                    .split(" ")
                    .map((word : any) => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(" ")
            })

            animeData.studios = data.studios.map((value : any) => {
                return value.name.toLowerCase()
                    .split(" ")
                    .map((word : any) => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(" ")
            })


            setDetail(animeData); 
        } catch (e) {
            setError('An error occured');
        }
        setLoading(false)
    }

    useEffect(() => {
        fetchData();
    }, [])
    
    return (
       <Box paddingTop={24}>
            <Container
                display={"flex"}
                alignContent={"center"}
                justifyContent={"center"}
                alignItems={"center"}
                minH={"80vh"}
            >
            { loading && !error &&  <Spinner color={"brand"} size={"xl"}/>}
            {
                !loading && detail &&
                <Box minH={"80vh"} paddingBottom={10} w={"100%"} display={"flex"} flexDirection={{ sm:"column", md:"row", lg:"row" }} justifyContent={"center"} alignItems={"start"}>
                    <Image src={detail.image} h={"80vh"} w={{ sm:"100%", md:"30%", lg:"30%" }} borderRadius={"xl"} />
                    <Box marginLeft={{ sm:0, md:10, lg:10}} w={{ sm:"100%", md:"50%", base:"50%"}} h={"100%"} marginTop={{ sm:10, md:2, lg:2}}>
                        <Heading textDecoration="underline" textUnderlineOffset={10} fontWeight="bold">{detail.title}</Heading>
                        <Text textAlign={"justify"} marginTop={8}>
                            {detail.description}
                        </Text>
                        <Heading fontWeight="bold" marginTop={10}>Categories</Heading>
                        <HStack wrap={"wrap"} marginTop={4}>
                            {
                                detail.genre.map((value : string) => {
                                    return (
                                        <Tag.Root size="xl" color={"brand"}>
                                            <Tag.Label>{value}</Tag.Label>
                                        </Tag.Root>
                                    )
                                })
                            }
                        </HStack>
                        <HStack w="100%" alignItems={"start"}>
                            <Box w="50%">
                                <Heading fontWeight="bold" marginTop={10}>Producers</Heading>
                                <HStack wrap="wrap" marginTop={4}>
                                    {
                                        detail.producers.map((value : string) => {
                                            return (
                                                <Tag.Root size="xl" color={"brand"}>
                                                    <Tag.Label>{value}</Tag.Label>
                                                </Tag.Root>
                                            )
                                        })
                                    }
                                </HStack>
                            </Box>
                            <Box w="50%">
                                <Heading fontWeight="bold" marginTop={10}>Studios</Heading>
                                <HStack wrap={"wrap"} marginTop={4}>
                                    {
                                        detail.studios.map((value : string) => {
                                            return (
                                                <Tag.Root size="xl" color={"brand"}>
                                                    <Tag.Label>{value}</Tag.Label>
                                                </Tag.Root>
                                            )
                                        })
                                    }
                                </HStack>
                            </Box>
                        </HStack>
                        <HStack wrap={"wrap"} marginTop={10} gap={"4%"} marginBottom={10}>
                            <Stat.Root>
                                <Stat.Label>Favorites</Stat.Label>
                                <Stat.ValueText>{(detail.favorites/1000) > 1 ? (detail.favorites/1000) : detail.favorites }k</Stat.ValueText>
                            </Stat.Root>
                            <Box w="48%">
                                <Text marginTop={1} fontWeight={"bold"} color="text" fontSize={"sm"}>
                                    Score: {detail.score}/10
                                </Text>
                                <Progress.Root w="100%" value={detail.score * 10}>
                                    <Progress.Track>
                                        <Progress.Range bg={"brand"} />
                                    </Progress.Track>
                                </Progress.Root>
                            </Box>
                        </HStack>
                        <Link to={"/#"}>
                            <Button colorPalette="teal" variant="solid">
                                <RiArrowLeftCircleFill/> Back
                            </Button>
                        </Link>
                    </Box>
                </Box> 
            }
        </Container>
       </Box>
    )
}

export default Detail; 