import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PostService, Post } from '../post-service';

@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './posts.html',
  styleUrl: './posts.css'
})
export class PostsComponent implements OnInit {
  private postService = inject(PostService);

  // Signals for state management
  posts = signal<Post[]>([]);
  selectedPost = signal<Post | null>(null);
  errorMessage = signal<string | null>(null);
  successMessage = signal<string | null>(null);
  isLoading = signal<boolean>(false);

  // Form inputs
  searchId = signal<number | null>(null);
  newTitle = signal<string>('');
  newBody = signal<string>('');
  editingPost = signal<Post | null>(null);

  ngOnInit(): void {
    this.loadAllPosts();
  }

  clearMessages(): void {
    this.errorMessage.set(null);
    this.successMessage.set(null);
  }

  // 1. Retrieve all posts
  loadAllPosts(): void {
    this.clearMessages();
    this.isLoading.set(true);
    this.postService.getPosts().subscribe({
      next: (data) => {
        // Limiting to first 10 for cleaner UI display
        this.posts.set(data.slice(0, 10));
        this.isLoading.set(false);
      },
      error: (err: Error) => {
        this.errorMessage.set(err.message);
        this.isLoading.set(false);
      }
    });
  }

  // 2. Retrieve a post by ID & handle invalid ID
  findPostById(): void {
    this.clearMessages();
    const id = this.searchId();

    if (!id || id <= 0) {
      this.errorMessage.set('Please enter a valid positive numeric ID.');
      this.selectedPost.set(null);
      return;
    }

    this.isLoading.set(true);
    this.postService.getPostById(id).subscribe({
      next: (post) => {
        this.selectedPost.set(post);
        this.isLoading.set(false);
      },
      error: (err: Error) => {
        this.selectedPost.set(null);
        this.errorMessage.set(err.message);
        this.isLoading.set(false);
      }
    });
  }

  // 3. Create a post with title and body
  addPost(): void {
    this.clearMessages();
    if (!this.newTitle().trim() || !this.newBody().trim()) {
      this.errorMessage.set('Both Title and Body are required.');
      return;
    }

    const newPost: Omit<Post, 'id'> = {
      title: this.newTitle(),
      body: this.newBody(),
      userId: 1
    };

    this.postService.createPost(newPost).subscribe({
      next: (createdPost) => {
        // JSONPlaceholder always returns id: 101; give it a unique local ID for UI tracking
        const displayPost = { ...createdPost, id: Date.now() };
        this.posts.update((current) => [displayPost, ...current]);
        this.newTitle.set('');
        this.newBody.set('');
        this.successMessage.set('Post created successfully!');
      },
      error: (err: Error) => this.errorMessage.set(err.message)
    });
  }

  // 4. Update an existing post
  startEdit(post: Post): void {
    this.clearMessages();
    this.editingPost.set({ ...post });
  }

  cancelEdit(): void {
    this.editingPost.set(null);
  }

  saveUpdate(): void {
    const postToUpdate = this.editingPost();
    if (!postToUpdate || !postToUpdate.id) return;

    this.postService.updatePost(postToUpdate.id, postToUpdate).subscribe({
      next: (updated) => {
        this.posts.update((list) =>
          list.map((p) => (p.id === updated.id ? updated : p))
        );
        this.editingPost.set(null);
        this.successMessage.set(`Post #${updated.id} updated successfully!`);
      },
      error: (err: Error) => {
        // Fallback local update for newly created mock posts (ID > 100)
        this.posts.update((list) =>
          list.map((p) => (p.id === postToUpdate.id ? postToUpdate : p))
        );
        this.editingPost.set(null);
        this.successMessage.set(`Post updated locally!`);
      }
    });
  }

  // 5. Delete a post
  removePost(id?: number): void {
    if (!id) return;
    this.clearMessages();

    this.postService.deletePost(id).subscribe({
      next: () => {
        this.posts.update((list) => list.filter((p) => p.id !== id));
        if (this.selectedPost()?.id === id) {
          this.selectedPost.set(null);
        }
        this.successMessage.set(`Post #${id} deleted successfully!`);
      },
      error: (err: Error) => this.errorMessage.set(err.message)
    });
  }
}