import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { get, push, ref, remove, set, update } from 'firebase/database'
import db from '../../firebase'

export const createProduct = createAsyncThunk('/createProduct', async (data) => {
    await set(push(ref(db, 'Product/productList')), data)
    return data
})

export const viewProduct = createAsyncThunk('/viewProduct', async () => {
    var arr = []
    const result = await get(ref(db, 'Product/productList'))
    let obj = result.val()

    for(var key in obj){
      arr.push({id : key, ...obj[key]})
    }
    return arr
})

export const deleteProduct = createAsyncThunk('/deleteProduct', async (id) => {
    await remove(ref(db,`Product/productList/${id}`))
    return id
})

export const updateProduct = createAsyncThunk('/updateProduct', async (data) => {
    await update(ref(db, `Product/productList/${data.id}`), data)
    return data
})

const ProductSlice = createSlice({
    name: "product",
    initialState: {
        productList: [],
    },
    reducers: {},
    extraReducers: (res) => {
        res.addCase(createProduct.fulfilled, (state, action) => {
            state.productList.push(action.payload)
        }).addCase(viewProduct.fulfilled, (state, action) => {
            state.productList = action.payload
        }).addCase(deleteProduct.fulfilled, (state, action) => {
            let { id } = action.payload
            let filterData = state.productList.filter((ele) => ele.id != id)
            state.productList = filterData
        }).addCase(updateProduct.fulfilled, (state, action) => {
            let { id } = action.payload
            let index = state.productList.findIndex((ele) => ele.id == id)
            if (index != -1) {
                state.productList[index] = action.payload
            } else {
                alert("Product Not Found")
            }
        })
    }
})

export default ProductSlice.reducer
