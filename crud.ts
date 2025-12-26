import { prisma } from "./lib/prisma"

async function run (){
    // const createUser = await prisma.user.create({
    //     data:{
    //         name:"Mohiin Ali",
    //         email:"mohinali@gmail.com"
    //     }
    // })
    // console.log("Created User:  ", createUser)


    //create post 
    // const createPost = await prisma.post.create({
    //     data :{
    //         title:"Alif Sarker Rock",
    //         content:"It is content",
    //         authorId: 1
    //     }
    // })
    // console.log("Created post : " , createPost)

    //---------

    // const createProfile = await prisma.profile.create({
    //     data:{
    //         bio:"Iam Alif Sarker ",
    //         userId: 1
    //     }
    // }) 
    // console.log(createProfile)



    // ------------------------------- Retive All Data

    const users = await prisma.user.findMany({
        include:{
            posts: true,
            profile:true
        }
    });
    console.dir(users, {depth : Infinity})


    //-----------------------------------Update user 
    // const updatedUser = await prisma.profile.update({
    //     where:{
    //         userId: 1
    //     },
    //     data:{
    //         bio:"Alif is a Full  Stack web developer !"
    //     },
    //     select:{
    //         id:true,
    //         bio:true,
    //         user:{
    //             select:{
    //                 name:true,
    //                 email:true,
    //                 role:true
    //             }

    //         }
    //     }
    // })
    // console.log("updated user : " , updatedUser)


    // ----------------------------------------delete user 
    //  const deleteUser = await prisma.user.delete({
    //     where :{
    //         id:3
    //     }
    //  })
    //  console.log(deleteUser)

}

run()
