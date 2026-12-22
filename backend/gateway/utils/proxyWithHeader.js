import proxy from "express-http-proxy"

export const proxyWithHeader =(serviceUrl)=>{
  return proxy(serviceUrl,{
    proxyReqOptDecorator:(proxyReqOpts,srcReq)=>{
      
      proxyReqOpts.headers = proxyReqOpts.headers || {};
      delete proxyReqOpts.headers["x-user-id"];
      if(srcReq.user){
        proxyReqOpts.headers["x-user-id"] = srcReq.user.userId
      }
       return proxyReqOpts;
    }
  })
}