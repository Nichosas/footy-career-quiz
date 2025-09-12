import { Player } from '../types/game';

export const players: Player[] = [
  // Easy Level Players
  {
    id: '1',
    name: 'Cristiano Ronaldo',
    nationality: 'Portogallo',
    position: 'Attaccante',
    birthYear: 1985,
    difficulty: 'easy',
    career: [
      { name: 'Sporting CP', years: '2002-2003' },
      { name: 'Manchester United', years: '2003-2009' },
      { name: 'Real Madrid', years: '2009-2018' },
      { name: 'Juventus', years: '2018-2021' },
      { name: 'Manchester United', years: '2021-2022' },
      { name: 'Al-Nassr', years: '2023-presente' }
    ]
  },
  {
    id: '2',
    name: 'Lionel Messi',
    nationality: 'Argentina',
    position: 'Attaccante',
    birthYear: 1987,
    difficulty: 'easy',
    career: [
      { name: 'Barcelona', years: '2004-2021' },
      { name: 'Paris Saint-Germain', years: '2021-2023' },
      { name: 'Inter Miami', years: '2023-presente' }
    ]
  },
  {
    id: '3',
    name: 'Zlatan Ibrahimović',
    nationality: 'Svezia',
    position: 'Attaccante',
    birthYear: 1981,
    difficulty: 'easy',
    career: [
      { name: 'Malmö FF', years: '1999-2001' },
      { name: 'Ajax', years: '2001-2004' },
      { name: 'Juventus', years: '2004-2006' },
      { name: 'Inter', years: '2006-2009' },
      { name: 'Barcelona', years: '2009-2010' },
      { name: 'AC Milan', years: '2010-2012' },
      { name: 'Paris Saint-Germain', years: '2012-2016' },
      { name: 'Manchester United', years: '2016-2018' },
      { name: 'LA Galaxy', years: '2018-2019' },
      { name: 'AC Milan', years: '2020-2023' }
    ]
  },
  // Medium Level Players
  {
    id: '4',
    name: 'Andrea Pirlo',
    nationality: 'Italia',
    position: 'Centrocampista',
    birthYear: 1979,
    difficulty: 'medium',
    career: [
      { name: 'Brescia', years: '1995-1998' },
      { name: 'Inter', years: '1998-2001' },
      { name: 'AC Milan', years: '2001-2011' },
      { name: 'Juventus', years: '2011-2015' },
      { name: 'New York City FC', years: '2015-2016' }
    ]
  },
  {
    id: '5',
    name: 'Kaká',
    nationality: 'Brasile',
    position: 'Trequartista',
    birthYear: 1982,
    difficulty: 'medium',
    career: [
      { name: 'São Paulo', years: '2001-2003' },
      { name: 'AC Milan', years: '2003-2009' },
      { name: 'Real Madrid', years: '2009-2013' },
      { name: 'AC Milan', years: '2013-2014' },
      { name: 'Orlando City', years: '2014-2017' }
    ]
  },
  {
    id: '6',
    name: 'David Beckham',
    nationality: 'Inghilterra',
    position: 'Centrocampista',
    birthYear: 1975,
    difficulty: 'medium',
    career: [
      { name: 'Manchester United', years: '1992-2003' },
      { name: 'Real Madrid', years: '2003-2007' },
      { name: 'LA Galaxy', years: '2007-2012' },
      { name: 'AC Milan', years: '2009, 2010' },
      { name: 'Paris Saint-Germain', years: '2013' }
    ]
  },
  // Hard Level Players
  {
    id: '7',
    name: 'Clarence Seedorf',
    nationality: 'Olanda',
    position: 'Centrocampista',
    birthYear: 1976,
    difficulty: 'hard',
    career: [
      { name: 'Ajax', years: '1992-1995' },
      { name: 'Sampdoria', years: '1995-1996' },
      { name: 'Real Madrid', years: '1996-1999' },
      { name: 'Inter', years: '1999-2002' },
      { name: 'AC Milan', years: '2002-2012' },
      { name: 'Botafogo', years: '2012-2014' }
    ]
  },
  {
    id: '8',
    name: 'Juan Sebastián Verón',
    nationality: 'Argentina',
    position: 'Centrocampista',
    birthYear: 1975,
    difficulty: 'hard',
    career: [
      { name: 'Estudiantes', years: '1993-1996' },
      { name: 'Boca Juniors', years: '1996-1998' },
      { name: 'Sampdoria', years: '1998-1999' },
      { name: 'Lazio', years: '1999-2001' },
      { name: 'Manchester United', years: '2001-2003' },
      { name: 'Chelsea', years: '2003-2006' },
      { name: 'Inter', years: '2006-2008' },
      { name: 'Estudiantes', years: '2008-2014' }
    ]
  },
  {
    id: '9',
    name: 'Nicolas Anelka',
    nationality: 'Francia',
    position: 'Attaccante',
    birthYear: 1979,
    difficulty: 'hard',
    career: [
      { name: 'Paris Saint-Germain', years: '1996-1997' },
      { name: 'Arsenal', years: '1997-1999' },
      { name: 'Real Madrid', years: '1999-2000' },
      { name: 'Paris Saint-Germain', years: '2000-2002' },
      { name: 'Liverpool', years: '2002' },
      { name: 'Manchester City', years: '2002-2005' },
      { name: 'Fenerbahçe', years: '2005-2006' },
      { name: 'Bolton Wanderers', years: '2006-2008' },
      { name: 'Chelsea', years: '2008-2012' },
      { name: 'Shanghai Shenhua', years: '2012' },
      { name: 'Juventus', years: '2013-2014' },
      { name: 'West Bromwich Albion', years: '2013-2014' },
      { name: 'Mumbai City FC', years: '2014-2015' }
    ]
  }
];

export const getPlayersByDifficulty = (difficulty: 'easy' | 'medium' | 'hard'): Player[] => {
  return players.filter(player => player.difficulty === difficulty);
};

export const getRandomPlayer = (difficulty: 'easy' | 'medium' | 'hard'): Player => {
  const filteredPlayers = getPlayersByDifficulty(difficulty);
  return filteredPlayers[Math.floor(Math.random() * filteredPlayers.length)];
};