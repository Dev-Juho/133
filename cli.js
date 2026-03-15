const { connectToDatabase, sequelize } = require('./util/db')
const { Blog } = require('./models')

const main = async () => {
  await connectToDatabase()
  const blogs = await Blog.findAll({
    order: [['likes', 'DESC']],
  })
  blogs.forEach((blog) => {
    const author = blog.author || 'Unknown'
    const title = blog.title
    const likes = blog.likes ?? 0
    console.log(`${author}: '${title}', ${likes} likes`)
  })
  await sequelize.close()
  process.exit(0)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
