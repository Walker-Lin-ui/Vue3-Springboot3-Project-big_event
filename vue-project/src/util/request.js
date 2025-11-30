//定制请求的实例

//导入axios  npm install axios
import axios from 'axios';
//定义一个变量,记录公共的前缀  ,  baseURL 从后端服务器获取数据
const baseURL = 'http://localhost:8080';
const instance = axios.create({baseURL})


//添加响应拦截器 本身就是异步的
instance.interceptors.response.use(
    result=>{
        return result.data;
    },
    err=>{
        alert('服务异常');
        return Promise.reject(err);//异步的状态转化成失败的状态
    }
)

//将实例对外暴露
export default instance;