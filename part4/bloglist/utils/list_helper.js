const lodash = require('lodash')
const blog = require('../models/blog')

const dummy = (blogs) => {
    return 1
}

const totalLikes = (blogs) => {
    return blogs.reduce((sum, blog) => sum = sum + blog.likes, 0)
}

const favoriteBlog = (blogs) => {
    return blogs.reduce((favorite, blog) => {
        if ((favorite === null) || (favorite.likes < blog.likes)) {
            favorite = blog
        } 
        return favorite
    }, null)
}

const mostBlogs = (blogs) => {
    if (blogs.length === 0) {
        return null
    }
    const groupedBlogs = lodash.groupBy(blogs, 'author')
    const summary = lodash.map(groupedBlogs, (blogList, author) => {
        return {
            author: author,
            blogs: blogList.length
        }
    })
    return lodash.maxBy(summary, 'blogs')
}

const mostLikes = (blogs) => {
    if (blogs.length === 0) {
        return null
    }
    const grouped = lodash.groupBy(blogs, 'author')
    const summary = lodash.map(grouped, (blogList, author) => {
        return {
            author: author,
            likes: lodash.sumBy(blogList, 'likes')
        }
    })
    return lodash.maxBy(summary, 'likes')
}

module.exports = {
    dummy, totalLikes, favoriteBlog, mostBlogs, mostLikes
}