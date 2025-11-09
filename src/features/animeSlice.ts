import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import type { PayloadAction } from "@reduxjs/toolkit";
import axios from "axios"

export interface AnimeShortData {
    id: number;
    image: string; 
    score: number; 
    title: string;    
}


export interface AnimeState {
  list: AnimeShortData[]
  top: AnimeShortData[]
  loading: boolean
  loadingTop: boolean, 
  errorTop: string | null,
  error: string | null
  hasNext: boolean; 
  currentPage: number; 
  totalList: number; 
  countPerPage: number;
  timer: number;
  query: string;
}

const initialState: AnimeState = {
  list: [],
  top: [],
  loading: false,
  loadingTop: true,
  errorTop: null,
  error: null,
  hasNext: true, 
  currentPage: 1, 
  totalList: 0, 
  countPerPage: 0,
  timer: 0, 
  query: ''
}

export const fetchAnimeList = createAsyncThunk("anime/fetchList", async (query: string = '') : Promise<{
    animeData : AnimeShortData[], nextPage : boolean, totalList : number, countPerPage : number
}> => {
    let res = await axios.get(`https://api.jikan.moe/v4/anime?page=${initialState.currentPage}`)        
    if (query !== '') {
        res = await axios.get(`https://api.jikan.moe/v4/anime?q=${query}`)  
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
    const totalList : number = res.data.pagination.items.total;
    const countPerPage : number = res.data.pagination.items.per_page;
    return {animeData, nextPage, totalList, countPerPage}
})


export const fetchTopAnime = createAsyncThunk("anime/fetchTop", async () : Promise<AnimeShortData[]> => {
  const res = await axios.get("https://api.jikan.moe/v4/top/anime?limit=4")
  const data : [] = res.data.data
  const animeData : AnimeShortData[] = data.map((value : any) => {
    return {
        id: value.mal_id,
        image: value.images.jpg.large_image_url, 
        score: value.score, 
        title: value.title
    }
  })
  return animeData
})


const animeSlice = createSlice({
  name: "anime",
  initialState,
  reducers: {
    clearList : (state) => {
        state.list = []
        state.loading = true
        state.error = null
    },
    changePage: (state, action: PayloadAction<{ currentPage: number; newList: AnimeShortData[]; nextPage: boolean }>) => {
        state.loading = false
        state.currentPage = action.payload.currentPage 
        state.list = action.payload.newList
        state.hasNext = action.payload.nextPage
    },
    changePageError : (state, action: PayloadAction<{error:string}>) => {
        state.loading = false
        state.list = []
        state.error = action.payload.error
    }, 
    changeQuery : (state, action: PayloadAction<{query:string}>) => {
        state.query = action.payload.query
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAnimeList.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchAnimeList.fulfilled, (state, action) => {
        state.loading = false
        state.list = action.payload.animeData
        state.hasNext = action.payload.nextPage
        state.totalList = action.payload.totalList
        state.countPerPage = action.payload.countPerPage
      })
      .addCase(fetchAnimeList.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || "Error fetching anime"
      })
      .addCase(fetchTopAnime.pending, (state) => {
        state.loadingTop = true
        state.errorTop = null
      })
      .addCase(fetchTopAnime.fulfilled, (state, action) => {
        state.loadingTop = false
        state.top = action.payload
      })
      .addCase(fetchTopAnime.rejected, (state, action) => {
        state.loadingTop = false
        state.errorTop = action.error.message || "Error fetching top anime"
      })
  },
})

export const { clearList, changePage, changePageError, changeQuery } = animeSlice.actions; 
export default animeSlice.reducer
