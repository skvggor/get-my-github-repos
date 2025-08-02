import { GetReposDto } from '@/presentation/dtos/get-repos.dto';
import { Injectable } from '@nestjs/common';

interface GitHubRepo {
  name: string;
  description: string;
  created_at: string;
  updated_at: string;
}

@Injectable()
export class GetReposService {
  constructor() {}

  async execute(input: { userName: string }): Promise<GetReposDto[]> {
    const response = await fetch(
      `${process.env.GITHUB_API_URL}/users/${input.userName}/repos?sort=created`,
      {
        headers: {
          Authorization: `Bearer ${process.env.GITHUB_PAT}`,
          Accept: 'application/vnd.github.v3+json',
          'X-GitHub-Api-Version': '2022-11-28',
        },
      },
    );

    const data = await response.json();

    if (!response.ok)
      throw new Error(`Failed to fetch repositories: ${response.statusText}`);

    return (data as GitHubRepo[]).map((repo) => ({
      name: repo.name,
      description: repo.description,
      createdAt: new Date(repo.created_at),
      updatedAt: new Date(repo.updated_at),
    }));
  }
}
