/* //导入axios  npm install axios
import axios from 'axios';
//定义一个变量,记录公共的前缀  ,  baseURL
const baseURL = 'http://localhost:8080';
const instance = axios.create({baseURL}) */

import request from '@/util/request.js'

//获取所有文章数据的函数
export function articleGetAllService() {
    return request.get('/article/getAll');

}

//根据文章分类和发布状态搜索的函数
export function articleSearchService(conditions) {
    return request.get('/article/search', { params: conditions });
}