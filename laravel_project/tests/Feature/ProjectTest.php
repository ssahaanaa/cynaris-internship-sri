<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProjectTest extends TestCase
{
    use RefreshDatabase;

    public function test_projects_page_is_publicly_accessible(): void
    {
        $response = $this->get(route('projects.index'));

        $response->assertStatus(200);
    }

    public function test_authenticated_user_can_create_a_project(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($user)->post(route('projects.store'), [
            'title' => 'Portfolio Website',
            'description' => 'My personal portfolio project.',
            'technology' => 'Laravel',
            'github_url' => 'https://github.com/example/portfolio',
            'live_url' => 'https://example.com',
        ]);

        $response->assertRedirect(route('projects.index'));

        $this->assertDatabaseHas('projects', [
            'title' => 'Portfolio Website',
            'user_id' => $user->id,
        ]);
    }

    public function test_guest_cannot_create_a_project(): void
    {
        $response = $this->post(route('projects.store'), [
            'title' => 'Portfolio Website',
            'description' => 'My personal portfolio project.',
        ]);

        $response->assertRedirect(route('login'));
    }

    public function test_authenticated_user_can_edit_their_project(): void
    {
        $user = User::factory()->create();

        $project = $user->projects()->create([
            'title' => 'Old Title',
            'description' => 'Old description.',
        ]);

        $response = $this->actingAs($user)->put(
            route('projects.update', $project),
            [
                'title' => 'Updated Title',
                'description' => 'Updated description.',
                'technology' => 'Laravel',
            ]
        );

        $response->assertRedirect(route('projects.index'));

        $this->assertDatabaseHas('projects', [
            'id' => $project->id,
            'title' => 'Updated Title',
        ]);
    }

    public function test_authenticated_user_can_delete_their_project(): void
    {
        $user = User::factory()->create();

        $project = $user->projects()->create([
            'title' => 'Project to Delete',
            'description' => 'This project will be deleted.',
        ]);

        $response = $this->actingAs($user)->delete(
            route('projects.destroy', $project)
        );

        $response->assertRedirect(route('projects.index'));

        $this->assertDatabaseMissing('projects', [
            'id' => $project->id,
        ]);
    }
}
