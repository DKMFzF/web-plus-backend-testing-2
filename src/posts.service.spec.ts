import { PostsService } from './posts.service';

describe('PostsService', () => {
  let postsService: PostsService;

  beforeEach(() => {
    postsService = new PostsService();
  });

  describe('.findMany', () => {
    const posts = [
      { text: 'Post 1' },
      { text: 'Post 2' },
      { text: 'Post 3' },
      { text: 'Post 4' },
    ];

    const expectedPosts = posts.map((post, idx) => ({
      id: String(idx + 1),
      text: post.text,
    }));

    beforeEach(() => {
      posts.forEach((post) => postsService.create(post));
    });

    it('returns all posts when no arguments are passed', () => {
      const result = postsService.findMany();
      expect(result).toEqual(expectedPosts);
      expect(result).toHaveLength(posts.length);
    });

    it('applies skip and limit independently and together', () => {
      const resultWithLimit = postsService.findMany({ limit: 2 });
      expect(resultWithLimit).toEqual(expectedPosts.slice(0, 2));

      const resultWithSkip = postsService.findMany({ skip: 2 });
      expect(resultWithSkip).toEqual(expectedPosts.slice(2));

      const resultWithSkipAndLimit = postsService.findMany({ skip: 1, limit: 2 });
      expect(resultWithSkipAndLimit).toEqual(expectedPosts.slice(1, 3));
    });

    // дополнительные кейсы для полного покрытия
    it('returns empty array when limit is 0 or NaN', () => {
      expect(postsService.findMany({ limit: 0 })).toEqual([]);
      expect(postsService.findMany({ limit: NaN })).toEqual([]);
    });

    it('returns empty array when skip is greater than available posts', () => {
      const result = postsService.findMany({ skip: 100 });
      expect(result).toEqual([]);
    });

    it('returns empty array when skip and limit are beyond range', () => {
      const result = postsService.findMany({ skip: 10, limit: 10 });
      expect(result).toEqual([]);
    });
  });
});
