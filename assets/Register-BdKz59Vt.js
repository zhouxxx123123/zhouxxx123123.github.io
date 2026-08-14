import{j as s,k as i,l as b,d as _,m as R,n as q,p as B,c as U,a as r,w as o,b as t,f as c,h as v,t as $,r as y,i as L,e as P,o as z}from"./index-CwZ8UgIj.js";import{c as E,h as C,_ as G}from"./_plugin-vue_export-helper-Chsv34QB.js";import{u as V,N as F,a as M,b as f,c as g,d as w,B as x,U as S,L as j}from"./user-DIn7vlJc.js";const D=s("input-group",`
 display: inline-flex;
 width: 100%;
 flex-wrap: nowrap;
 vertical-align: bottom;
`,[i(">",[s("input",[i("&:not(:last-child)",`
 border-top-right-radius: 0!important;
 border-bottom-right-radius: 0!important;
 `),i("&:not(:first-child)",`
 border-top-left-radius: 0!important;
 border-bottom-left-radius: 0!important;
 margin-left: -1px!important;
 `)]),s("button",[i("&:not(:last-child)",`
 border-top-right-radius: 0!important;
 border-bottom-right-radius: 0!important;
 `,[b("state-border, border",`
 border-top-right-radius: 0!important;
 border-bottom-right-radius: 0!important;
 `)]),i("&:not(:first-child)",`
 border-top-left-radius: 0!important;
 border-bottom-left-radius: 0!important;
 `,[b("state-border, border",`
 border-top-left-radius: 0!important;
 border-bottom-left-radius: 0!important;
 `)])]),i("*",[i("&:not(:last-child)",`
 border-top-right-radius: 0!important;
 border-bottom-right-radius: 0!important;
 `,[i(">",[s("input",`
 border-top-right-radius: 0!important;
 border-bottom-right-radius: 0!important;
 `),s("base-selection",[s("base-selection-label",`
 border-top-right-radius: 0!important;
 border-bottom-right-radius: 0!important;
 `),s("base-selection-tags",`
 border-top-right-radius: 0!important;
 border-bottom-right-radius: 0!important;
 `),b("box-shadow, border, state-border",`
 border-top-right-radius: 0!important;
 border-bottom-right-radius: 0!important;
 `)])])]),i("&:not(:first-child)",`
 margin-left: -1px!important;
 border-top-left-radius: 0!important;
 border-bottom-left-radius: 0!important;
 `,[i(">",[s("input",`
 border-top-left-radius: 0!important;
 border-bottom-left-radius: 0!important;
 `),s("base-selection",[s("base-selection-label",`
 border-top-left-radius: 0!important;
 border-bottom-left-radius: 0!important;
 `),s("base-selection-tags",`
 border-top-left-radius: 0!important;
 border-bottom-left-radius: 0!important;
 `),b("box-shadow, border, state-border",`
 border-top-left-radius: 0!important;
 border-bottom-left-radius: 0!important;
 `)])])])])])]),T={},A=_({name:"InputGroup",props:T,setup(u){const{mergedClsPrefixRef:m}=q(u);return B("-input-group",D,m),{mergedClsPrefix:m}},render(){const{mergedClsPrefix:u}=this;return R("div",{class:`${u}-input-group`},this.$slots)}});const H=E("mail",[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]]),J={class:"auth-container"},K={class:"footer"},O=_({__name:"Register",setup(u){const m=P(),n=V(),h=y(!1),p=y(0),a=L({email:"",code:"",username:"",password:""}),k={email:{required:!0,message:"请输入邮箱",trigger:"blur"},code:{required:!0,message:"请输入验证码",trigger:"blur"},username:{required:!0,message:"请设置用户名",trigger:"blur"},password:{required:!0,message:"请设置密码",trigger:"blur"}},N=async()=>{if(!a.email)return n.warning("请先填写邮箱");try{await C.post("/register/getRegisterEmailCode",{email:a.email}),n.success("验证码已发送，请查收邮件"),p.value=60;const l=setInterval(()=>{p.value--,p.value<=0&&clearInterval(l)},1e3)}catch{n.error("验证码发送失败")}},I=async()=>{h.value=!0;try{const l=await C.post("/register/register",a);l.data.code===200?(n.success("注册成功，请登录"),m.push("/login")):n.error("注册失败: "+l.data.message)}catch{n.error("注册请求异常")}finally{h.value=!1}};return(l,e)=>(z(),U("div",J,[r(t(F),{class:"auth-card",hoverable:""},{default:o(()=>[e[7]||(e[7]=c("div",{class:"header"},[c("h2",{class:"title"},"注册新用户"),c("p",{class:"subtitle"},"创建您的音乐视唱账号")],-1)),r(t(M),{ref:"formRef",model:a,rules:k,size:"large"},{default:o(()=>[r(t(f),{path:"email",label:"邮箱"},{default:o(()=>[r(t(A),null,{default:o(()=>[r(t(g),{value:a.email,"onUpdate:value":e[0]||(e[0]=d=>a.email=d),placeholder:"请输入邮箱"},{prefix:o(()=>[r(t(w),{component:t(H)},null,8,["component"])]),_:1},8,["value"]),r(t(x),{disabled:p.value>0,onClick:N,ghost:"",type:"primary"},{default:o(()=>[v($(p.value>0?`${p.value}s`:"获取验证码"),1)]),_:1},8,["disabled"])]),_:1})]),_:1}),r(t(f),{path:"code",label:"验证码"},{default:o(()=>[r(t(g),{value:a.code,"onUpdate:value":e[1]||(e[1]=d=>a.code=d),placeholder:"请输入邮件验证码"},null,8,["value"])]),_:1}),r(t(f),{path:"username",label:"用户名"},{default:o(()=>[r(t(g),{value:a.username,"onUpdate:value":e[2]||(e[2]=d=>a.username=d),placeholder:"设置用户名"},{prefix:o(()=>[r(t(w),{component:t(S)},null,8,["component"])]),_:1},8,["value"])]),_:1}),r(t(f),{path:"password",label:"密码"},{default:o(()=>[r(t(g),{value:a.password,"onUpdate:value":e[3]||(e[3]=d=>a.password=d),type:"password","show-password-on":"click",placeholder:"设置密码"},{prefix:o(()=>[r(t(w),{component:t(j)},null,8,["component"])]),_:1},8,["value"])]),_:1}),r(t(x),{type:"primary",block:"",size:"large",loading:h.value,onClick:I},{default:o(()=>[...e[5]||(e[5]=[v(" 立即注册 ",-1)])]),_:1},8,["loading"])]),_:1},8,["model"]),c("div",K,[r(t(x),{text:"",type:"primary",onClick:e[4]||(e[4]=d=>l.$router.push("/login"))},{default:o(()=>[...e[6]||(e[6]=[v(" 已有账号？去登录 ",-1)])]),_:1})])]),_:1})]))}}),Y=G(O,[["__scopeId","data-v-8c509a5f"]]);export{Y as default};
