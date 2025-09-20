<template>
<div class="container">
    <div class="header">
        <p class="detail">请假单</p>
        <div class="qrcode">
            <img :src="qRCodeUrl" alt="">
            <p>请假二维码</p>
        </div>
    </div>
    <div class="content">
        <div class="content-title text-style">请假详细信息</div>
        <div class="content-body">
            <div class="content-left-item">
                <div class="text-style label">请假人：</div>
                <div class="text-style text">{{ leaveInfo?.studentId }}</div>
            </div>
            <div class="content-left-item">
                <div class="text-style label">姓名：</div>
                <div class="text-style text">{{ leaveInfo?.studentName }}</div>
            </div>
            <div class="content-left-item">
                <div class="text-style label destination">请假主要去向：</div>
                <div class="text-style text destination">{{ leaveInfo?.destination }}</div>
            </div>
            <div class="content-left-item">
                <div class="text-style label">请假类型：</div>
                <div class="text-style text">{{ leaveInfo?.leaveType }}</div>
            </div>
            <div class="content-left-item">
                <div class="text-style label">请假具体地址：</div>
                <div class="text-style text">{{ leaveInfo?.address }}</div>
            </div>
            <div class="content-left-item">
                <div class="text-style label">请假具体地址：</div>
                <div class="text-style text">{{ leaveInfo?.address }}</div>
            </div>
            <div class="content-left-item">
                <div class="text-style label">家长电话：</div>
                <div class="text-style text">{{ leaveInfo?.parentPhone }}</div>
            </div>
            <div class="content-left-item">
                <div class="text-style label">学生电话：</div>
                <div class="text-style text">{{ leaveInfo?.studentPhone }}</div>
            </div>
            <div class="content-left-item">
                <div class="text-style label">请假开始时间：</div>
                <div class="text-style text">{{ leaveInfo?.startTime }}</div>
            </div>
            <div class="content-left-item">
                <div class="text-style label">请假结束时间：</div>
                <div class="text-style text">{{ leaveInfo?.endTime }}</div>
            </div>
            <div class="content-left-item">
                <div class="text-style label">请假时长：</div>
                <div class="text-style text">{{ leaveInfo?.duration }}</div>
            </div>
            <div class="content-left-item">
                <div class="text-style label">请假理由</div>
                <div class="text-style text">{{ leaveInfo?.reason }}</div>
            </div>
            <div class="content-left-item">
                <div class="text-style label">请假审批状态：</div>
                <div class="text-style text status">{{ leaveInfo?.status }}</div>
            </div>
            <div class="content-left-item">
                <div class="text-style label">备注</div>
                <div class="text-style text">{{ leaveInfo?.remark }}</div>
            </div>
            <div class="content-left-item">
                <div class="text-style label">附件照片</div>
                <div class="text-style text">{{ leaveInfo?.remark }}</div>
            </div>
            <div class="content-left-item">
                <div class="text-style label">备注</div>
                <div class="text-style text">
                    <img @click="toggleImage" class="attachment" alt="请假附件" :src="leaveInfo?.attachment"></img>
                </div>
            </div>
            <div class="content-left-item text-style">
                该生已知晓并同意遵守《海口经济学院 学生外出请假安全责任承诺书》内容
            </div>
            <div class="content-left-item">
                <div class="text-style label">是否销假</div>
                <div class="text-style text">{{ leaveInfo?.cancelStatus }}</div>
            </div>
        </div>
        <div class="content-upload">
            <div class="upload">
                <div class="upload-title">
                    <span>*</span>
                    销假照片上传
                </div>  
                <div class="upload-add">  
                    <img :src="AddIcon" alt="">  
                </div>
            </div>
        </div>
        <div class="content-apply">
            <a href="/#">申请销假</a>  
        </div>
    </div>
    <div class="footer">
        <div class="text">查看请假审批流程</div>
        <div class="time">海口经济学院2021-2025</div>
    </div>
</div>
<div v-if="bigAttachmentVisible" @click="toggleImage" class="fullscreen-big-image">  
    <img :src="leaveInfo?.attachment" alt="放大图像">  
</div> 
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import AddIcon from '../../assets/images/add.png'
import QRCode from 'qrcode';

const bigAttachmentVisible = ref(false);
const qRCodeUrl = ref('');
// 请假信息数据
const leaveInfo = reactive({
    studentId: '202415002382',
    studentName: '扶妍',
    destination: '离校不离岛',
    leaveType: '病假',
    address: '人民医院',
    parentPhone: '13277650421',
    studentPhone: '18279940316',
    startTime: '2025/09/20 19:30',
    endTime: '2025/09/21 20:00',
    duration: '1天',
    reason: '看病',
    status: '审批通过！',
    remark: '辅导员审批审批意见：同意；',
    attachment: 'https://img2.baidu.com/it/u=3018303209,1765139986&fm=253&fmt=auto&app=120&f=JPEG?w=500&h=722',
    cancelStatus: '未消假'
})
/** 放大图片 */
function toggleImage() {
    bigAttachmentVisible.value = !bigAttachmentVisible.value;
}

onMounted(() => {
    QRCode.toDataURL(location.href)
    .then(url => {
        qRCodeUrl.value = url;
    })
    .catch(err => {
        console.error(err)
    })
})
</script>

<style lang="scss" scoped>
*{
    margin: 0px;
    padding: 0px;
}
ul, li{
    list-style: none;
}
a{
    text-decoration: none;
    color: inherit
}
.container {
    width: 100vw;
    margin: 0 auto;
}
.container .header{
    padding: 15px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    .detail {
        font-size: 25px;
        margin-left: 30px;
        font-weight: bold;
    }
    .qrcode {
        display: flex;
        flex-direction: column;
        align-items: start;
        justify-content: start;
        gap: 20px;
        img {
            width: 100px;
            height: 100px;
        }
        p {
            margin-left: -20px;
            font-size: 18px;
        }
    }
}
.content {
    margin-top: 3px;
    border-top: 1px solid #e0e0e0;
    .text-style {
        padding: 8px 15px;
        font-size: 18px;
    }
    .content-title {
        color: gray;
        border-bottom: 1px solid #e0e0e0;
    }
    .content-body {
        display: flex;
        flex-direction: column;
        .content-left-item {
            border-bottom: 1px solid #e0e0e0;
            display: flex;
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
            .label {
                width: 140px;
                &.destination {
                    padding: 15px 15px;
                    color: red;
                }
            }
            .text {
                flex: 1;
                &.destination {
                    padding: 15px 15px;
                    color: red;
                    font-size: 30px;
                }
                &.status {
                    color: red;
                    font-size: 30px;
                }
                .attachment {
                    max-width: 100px;
                    max-height: 110px;
                }
            }
        }
    }
    .content-upload {
        display: flex;
        flex-direction: column;
        .upload {
            display: flex;
            flex-direction: column;
            margin-left: 20px;
            padding: 10px 0;
            border-bottom: 1px solid #e0e0e0;
            .upload-title {
                span {
                    color: red;
                }
                margin-bottom: 10px;
            }
            .upload-add {
                img {
                    width: 94px;
                    height: 94px;
                }
            }
        }
    }
    .content-apply {
        display: flex;
        justify-content: center;
        align-items: center;
        a {
            display: block;
            width: 80%;
            margin: 10px auto;
            background-color: #1aa419;
            color: #fff;
            padding: 12px 0;
            border-radius: 8px;
            text-align: center;
            border: none;
        }
    }
}
.fullscreen-big-image {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.8);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
    img {
        width: 90%;
        height: 90%;
    }
}
.footer {
    padding-top: 10px;
    border-top: 1px solid #e0e0e0;
    .text {
        font-size: 18px;
        margin-left: 10px;
    }
    .time {
        margin: 20px 0 5px;
        text-align: center;
        font-size: 15px;
        color: gray;
    }
}
</style>
