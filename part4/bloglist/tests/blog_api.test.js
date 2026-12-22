const assert = require('node:assert')
const { test, after, beforeEach } = require('node:test')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const helper = require('./test_helper')
const Blog = require('../models/blog')

const api = supertest(app)

beforeEach(async () => {
    await Blog.deleteMany({})
    await Blog.insertMany(helper.initialBlogs)
})

test('blogs are returned as json', async () => {
    await api
        .get('/api/blogs')
        .expect(200)
        .expect('Content-Type', /application\/json/)
})

test('blogs use id instead of _id', async () => {
    const response = await api.get('/api/blogs')
    const blog = response.body[0]

    assert.ok(blog.id)
})

test('new blogs are successfully created', async () => {
    const blog = {
        title: "Test Blog",
        author: "Test Author",
        url: "https://testblog.com/",
        likes: 9,
    }

    const postResponse = await api
        .post('/api/blogs')
        .send(blog)
        .expect(201)
        .expect('Content-Type', /application\/json/)

    const getResponse = await api.get(`/api/blogs/`)

    assert.strictEqual(getResponse.body.length, helper.initialBlogs.length + 1)
    assert.deepStrictEqual(postResponse.body, getResponse.body[helper.initialBlogs.length])
})

test('when likes are not defined, default value is 0', async () => {
    const blog = {
        title: "Test No Likes",
        author: "Test Author",
        url: "https://testblog.com/",
    }

    const response = await api
        .post('/api/blogs')
        .send(blog)

    assert.strictEqual(response.body.likes, 0)
})

test('when title is not defined, return status 400', async () => {
    const blog = {
        author: "Test Author",
        url: "https://testblog.com/",
    }

    await api.post('/api/blogs')
        .send(blog)
        .expect(400)
})

test('when url is undefined, return status 400', async () => {
    const blog = {
        title: "Test No Likes",
        author: "Test Author",
    }

    await api.post('/api/blogs')
        .send(blog)
        .expect(400)
})

test('when deleting a blog post, returns status 204', async () => {
    const id = helper.initialBlogs[0]._id
    await api.delete(`/api/blogs/${id}`)
            .expect(204)

    const getResponse = await api.get('/api/blogs')

    assert.strictEqual(getResponse.body.length + 1, helper.initialBlogs.length)
})

test('when updating likes, return status 200', async () => {
    const blog = {
        id: "5a422aa71b54a676234d17f8",
        title: "Go To Statement Considered Harmful",
        author: "Edsger W. Dijkstra",
        url: "http://www.u.arizona.edu/~rubinson/copyright_violations/Go_To_Considered_Harmful.html",
        likes: 7,
    }

    const response = await api.put(`/api/blogs/${blog.id}`)
                        .send(blog)
                        .expect(200)

    assert.deepStrictEqual(response.body, blog)
    
})

after(async () => {
    await mongoose.connection.close()
})