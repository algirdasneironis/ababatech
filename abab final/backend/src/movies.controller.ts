import {
  Controller,
  Get,
  Post,
  Body,
  Query,
  UseGuards,
} from '@nestjs/common';
import { IsString, MinLength } from 'class-validator';
import { AuthGuard } from './auth.guard';

class MovieDto {
  @IsString()
  @MinLength(1, { message: 'Title is required' })
  title: string;

  @IsString()
  @MinLength(1, { message: 'Director is required' })
  director: string;
}

@Controller('movies')
@UseGuards(AuthGuard)
export class MoviesController {
  private movies = [
    { id: 1, title: 'Breaking Bad', director: 'Vince Gilligan' },
    { id: 2, title: 'Better Call Saul', director: 'Vince Gilligan' },
    { id: 3, title: 'The Matrix', director: 'The Wachowskis' },
    { id: 4, title: 'kaciuks', director: 'Algirdas Neironis' },
    { id: 5, title: 'The Shawshank Redemption', director: 'Frank Darabont' },
    { id: 6, title: 'The Godfather', director: 'Francis Ford Coppola' },
    { id: 7, title: 'The Dark Knight', director: 'Christopher Nolan' },
    { id: 8, title: 'The Godfather Part II', director: 'Francis Ford Coppola' },
    { id: 9, title: '12 Angry Men', director: 'Sidney Lumet' },
    { id: 10, title: 'The Lord of the Rings: The Return of the King', director: 'Peter Jackson' },
    { id: 11, title: 'Schindler\'s List', director: 'Steven Spielberg' },
    { id: 12, title: 'Pulp Fiction', director: 'Quentin Tarantino' },
    { id: 13, title: 'The Lord of the Rings: The Fellowship of the Ring', director: 'Peter Jackson' },
    { id: 14, title: 'Forrest Gump', director: 'Robert Zemeckis' },
  ];

  @Get()
  getMovies(@Query('search') search?: string, @Query('sort') sort?: string) {
    let result = [...this.movies];

    if (search) {
      result = result.filter((m) =>
        m.title.toLowerCase().includes(search.toLowerCase()),
      );
    }

    if (sort === 'asc') {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sort === 'desc') {
      result.sort((a, b) => b.title.localeCompare(a.title));
    }

    return result;
  }

  @Post()
  addMovie(@Body() body: MovieDto) {
    const newMovie = {
      id: this.movies.length + 1,
      title: body.title,
      director: body.director,
    };
    this.movies.push(newMovie);
    return newMovie;
  }
}
