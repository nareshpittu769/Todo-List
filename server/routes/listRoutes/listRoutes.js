import express from "express"
import { createList, getLists } from "../../controllers/listController/listConroller.js"

const router = express.Router()

router.post('/create-list', createList)
router.get('/my-lists',getLists)


export default router