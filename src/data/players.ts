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
  },
  // More Easy Level Players
  {
    id: '10',
    name: 'Neymar Jr',
    nationality: 'Brasile',
    position: 'Attaccante',
    birthYear: 1992,
    difficulty: 'easy',
    career: [
      { name: 'Santos', years: '2009-2013' },
      { name: 'Barcelona', years: '2013-2017' },
      { name: 'Paris Saint-Germain', years: '2017-2023' },
      { name: 'Al-Hilal', years: '2023-presente' }
    ]
  },
  {
    id: '11',
    name: 'Kylian Mbappé',
    nationality: 'Francia',
    position: 'Attaccante',
    birthYear: 1998,
    difficulty: 'easy',
    career: [
      { name: 'AS Monaco', years: '2015-2018' },
      { name: 'Paris Saint-Germain', years: '2018-2024' },
      { name: 'Real Madrid', years: '2024-presente' }
    ]
  },
  {
    id: '12',
    name: 'Erling Haaland',
    nationality: 'Norvegia',
    position: 'Attaccante',
    birthYear: 2000,
    difficulty: 'easy',
    career: [
      { name: 'Molde FK', years: '2017-2019' },
      { name: 'Red Bull Salzburg', years: '2019-2020' },
      { name: 'Borussia Dortmund', years: '2020-2022' },
      { name: 'Manchester City', years: '2022-presente' }
    ]
  },
  {
    id: '13',
    name: 'Kevin De Bruyne',
    nationality: 'Belgio',
    position: 'Centrocampista',
    birthYear: 1991,
    difficulty: 'easy',
    career: [
      { name: 'Genk', years: '2008-2012' },
      { name: 'Chelsea', years: '2012-2014' },
      { name: 'VfL Wolfsburg', years: '2014-2015' },
      { name: 'Manchester City', years: '2015-presente' }
    ]
  },
  {
    id: '14',
    name: 'Robert Lewandowski',
    nationality: 'Polonia',
    position: 'Attaccante',
    birthYear: 1988,
    difficulty: 'easy',
    career: [
      { name: 'Znicz Pruszków', years: '2006-2008' },
      { name: 'Lech Poznań', years: '2008-2010' },
      { name: 'Borussia Dortmund', years: '2010-2014' },
      { name: 'Bayern Monaco', years: '2014-2022' },
      { name: 'Barcelona', years: '2022-presente' }
    ]
  },
  {
    id: '15',
    name: 'Sergio Ramos',
    nationality: 'Spagna',
    position: 'Difensore',
    birthYear: 1986,
    difficulty: 'easy',
    career: [
      { name: 'Sevilla', years: '2003-2005' },
      { name: 'Real Madrid', years: '2005-2021' },
      { name: 'Paris Saint-Germain', years: '2021-2023' },
      { name: 'Sevilla', years: '2023-presente' }
    ]
  },
  {
    id: '16',
    name: 'Mohamed Salah',
    nationality: 'Egitto',
    position: 'Attaccante',
    birthYear: 1992,
    difficulty: 'easy',
    career: [
      { name: 'El Mokawloon', years: '2010-2012' },
      { name: 'Basel', years: '2012-2014' },
      { name: 'Chelsea', years: '2014-2016' },
      { name: 'AS Roma', years: '2016-2017' },
      { name: 'Liverpool', years: '2017-presente' }
    ]
  },
  {
    id: '17',
    name: 'Virgil van Dijk',
    nationality: 'Olanda',
    position: 'Difensore',
    birthYear: 1991,
    difficulty: 'easy',
    career: [
      { name: 'Groningen', years: '2010-2013' },
      { name: 'Celtic', years: '2013-2015' },
      { name: 'Southampton', years: '2015-2018' },
      { name: 'Liverpool', years: '2018-presente' }
    ]
  },
  {
    id: '18',
    name: 'Luka Modrić',
    nationality: 'Croazia',
    position: 'Centrocampista',
    birthYear: 1985,
    difficulty: 'easy',
    career: [
      { name: 'Dinamo Zagabria', years: '2003-2008' },
      { name: 'Tottenham', years: '2008-2012' },
      { name: 'Real Madrid', years: '2012-presente' }
    ]
  },
  {
    id: '19',
    name: 'Harry Kane',
    nationality: 'Inghilterra',
    position: 'Attaccante',
    birthYear: 1993,
    difficulty: 'easy',
    career: [
      { name: 'Tottenham', years: '2009-2023' },
      { name: 'Bayern Monaco', years: '2023-presente' }
    ]
  },
  {
    id: '20',
    name: 'Sadio Mané',
    nationality: 'Senegal',
    position: 'Attaccante',
    birthYear: 1992,
    difficulty: 'easy',
    career: [
      { name: 'Metz', years: '2011-2012' },
      { name: 'Red Bull Salzburg', years: '2012-2014' },
      { name: 'Southampton', years: '2014-2016' },
      { name: 'Liverpool', years: '2016-2022' },
      { name: 'Bayern Monaco', years: '2022-2023' },
      { name: 'Al-Nassr', years: '2023-presente' }
    ]
  },
  {
    id: '21',
    name: 'Benzema',
    nationality: 'Francia',
    position: 'Attaccante',
    birthYear: 1987,
    difficulty: 'easy',
    career: [
      { name: 'Olympique Lione', years: '2005-2009' },
      { name: 'Real Madrid', years: '2009-2023' },
      { name: 'Al-Ittihad', years: '2023-presente' }
    ]
  },
  {
    id: '22',
    name: 'Gareth Bale',
    nationality: 'Galles',
    position: 'Attaccante',
    birthYear: 1989,
    difficulty: 'easy',
    career: [
      { name: 'Southampton', years: '2006-2007' },
      { name: 'Tottenham', years: '2007-2013' },
      { name: 'Real Madrid', years: '2013-2022' },
      { name: 'Los Angeles FC', years: '2022-2023' }
    ]
  },
  {
    id: '23',
    name: 'Paul Pogba',
    nationality: 'Francia',
    position: 'Centrocampista',
    birthYear: 1993,
    difficulty: 'easy',
    career: [
      { name: 'Le Havre', years: '2007-2009' },
      { name: 'Manchester United', years: '2009-2012' },
      { name: 'Juventus', years: '2012-2016' },
      { name: 'Manchester United', years: '2016-2022' },
      { name: 'Juventus', years: '2022-presente' }
    ]
  },
  // More Medium Level Players
  {
    id: '24',
    name: 'Thiago Silva',
    nationality: 'Brasile',
    position: 'Difensore',
    birthYear: 1984,
    difficulty: 'medium',
    career: [
      { name: 'Juventude', years: '2002-2004' },
      { name: 'Porto', years: '2004-2008' },
      { name: 'Dinamo Mosca', years: '2005-2006' },
      { name: 'Fluminense', years: '2006-2008' },
      { name: 'AC Milan', years: '2009-2012' },
      { name: 'Paris Saint-Germain', years: '2012-2020' },
      { name: 'Chelsea', years: '2020-2024' },
      { name: 'Fluminense', years: '2024-presente' }
    ]
  },
  {
    id: '25',
    name: 'Marco Verratti',
    nationality: 'Italia',
    position: 'Centrocampista',
    birthYear: 1992,
    difficulty: 'medium',
    career: [
      { name: 'Pescara', years: '2008-2012' },
      { name: 'Paris Saint-Germain', years: '2012-2023' },
      { name: 'Al-Arabi', years: '2023-presente' }
    ]
  },
  {
    id: '26',
    name: 'Casemiro',
    nationality: 'Brasile',
    position: 'Centrocampista',
    birthYear: 1992,
    difficulty: 'medium',
    career: [
      { name: 'São Paulo', years: '2010-2013' },
      { name: 'Real Madrid', years: '2013-2022' },
      { name: 'Manchester United', years: '2022-presente' }
    ]
  },
  {
    id: '27',
    name: 'Alisson Becker',
    nationality: 'Brasile',
    position: 'Portiere',
    birthYear: 1993,
    difficulty: 'medium',
    career: [
      { name: 'Internacional', years: '2011-2016' },
      { name: 'AS Roma', years: '2016-2018' },
      { name: 'Liverpool', years: '2018-presente' }
    ]
  },
  {
    id: '28',
    name: 'Thibaut Courtois',
    nationality: 'Belgio',
    position: 'Portiere',
    birthYear: 1992,
    difficulty: 'medium',
    career: [
      { name: 'Genk', years: '2009-2011' },
      { name: 'Chelsea', years: '2011-2018' },
      { name: 'Atlético Madrid', years: '2011-2014' },
      { name: 'Real Madrid', years: '2018-presente' }
    ]
  },
  {
    id: '29',
    name: 'Joshua Kimmich',
    nationality: 'Germania',
    position: 'Centrocampista',
    birthYear: 1995,
    difficulty: 'medium',
    career: [
      { name: 'VfB Stuttgart', years: '2013-2015' },
      { name: 'Bayern Monaco', years: '2015-presente' }
    ]
  },
  {
    id: '30',
    name: 'Mason Mount',
    nationality: 'Inghilterra',
    position: 'Centrocampista',
    birthYear: 1999,
    difficulty: 'medium',
    career: [
      { name: 'Chelsea', years: '2017-2023' },
      { name: 'Manchester United', years: '2023-presente' }
    ]
  },
  {
    id: '31',
    name: 'Jamal Musiala',
    nationality: 'Germania',
    position: 'Centrocampista',
    birthYear: 2003,
    difficulty: 'medium',
    career: [
      { name: 'Chelsea', years: '2019-2020' },
      { name: 'Bayern Monaco', years: '2020-presente' }
    ]
  },
  {
    id: '32',
    name: 'Federico Chiesa',
    nationality: 'Italia',
    position: 'Attaccante',
    birthYear: 1997,
    difficulty: 'medium',
    career: [
      { name: 'Fiorentina', years: '2016-2020' },
      { name: 'Juventus', years: '2020-2024' },
      { name: 'Liverpool', years: '2024-presente' }
    ]
  },
  {
    id: '33',
    name: 'Raphinha',
    nationality: 'Brasile',
    position: 'Attaccante',
    birthYear: 1996,
    difficulty: 'medium',
    career: [
      { name: 'Avaí', years: '2015-2016' },
      { name: 'Vitória Guimarães', years: '2016-2018' },
      { name: 'Sporting CP', years: '2018-2019' },
      { name: 'Rennes', years: '2019-2020' },
      { name: 'Leeds United', years: '2020-2022' },
      { name: 'Barcelona', years: '2022-presente' }
    ]
  },
  {
    id: '34',
    name: 'Bukayo Saka',
    nationality: 'Inghilterra',
    position: 'Attaccante',
    birthYear: 2001,
    difficulty: 'medium',
    career: [
      { name: 'Arsenal', years: '2018-presente' }
    ]
  },
  {
    id: '35',
    name: 'Phil Foden',
    nationality: 'Inghilterra',
    position: 'Centrocampista',
    birthYear: 2000,
    difficulty: 'medium',
    career: [
      { name: 'Manchester City', years: '2017-presente' }
    ]
  },
  {
    id: '36',
    name: 'Gianluigi Donnarumma',
    nationality: 'Italia',
    position: 'Portiere',
    birthYear: 1999,
    difficulty: 'medium',
    career: [
      { name: 'AC Milan', years: '2015-2021' },
      { name: 'Paris Saint-Germain', years: '2021-presente' }
    ]
  },
  {
    id: '37',
    name: 'Ciro Immobile',
    nationality: 'Italia',
    position: 'Attaccante',
    birthYear: 1990,
    difficulty: 'medium',
    career: [
      { name: 'Juventus', years: '2009-2012' },
      { name: 'Pescara', years: '2012-2013' },
      { name: 'Genoa', years: '2013-2014' },
      { name: 'Torino', years: '2014-2015' },
      { name: 'Borussia Dortmund', years: '2014-2015' },
      { name: 'Sevilla', years: '2015-2016' },
      { name: 'Lazio', years: '2016-2024' },
      { name: 'Besiktas', years: '2024-presente' }
    ]
  },
  {
    id: '38',
    name: 'Lorenzo Insigne',
    nationality: 'Italia',
    position: 'Attaccante',
    birthYear: 1991,
    difficulty: 'medium',
    career: [
      { name: 'Napoli', years: '2009-2022' },
      { name: 'Toronto FC', years: '2022-presente' }
    ]
  },
  {
    id: '39',
    name: 'Romelu Lukaku',
    nationality: 'Belgio',
    position: 'Attaccante',
    birthYear: 1993,
    difficulty: 'medium',
    career: [
      { name: 'Anderlecht', years: '2009-2011' },
      { name: 'Chelsea', years: '2011-2014' },
      { name: 'Everton', years: '2014-2017' },
      { name: 'Manchester United', years: '2017-2019' },
      { name: 'Inter', years: '2019-2021' },
      { name: 'Chelsea', years: '2021-2023' },
      { name: 'AS Roma', years: '2023-2024' },
      { name: 'Napoli', years: '2024-presente' }
    ]
  },
  // More Hard Level Players
  {
    id: '40',
    name: 'Gennaro Gattuso',
    nationality: 'Italia',
    position: 'Centrocampista',
    birthYear: 1978,
    difficulty: 'hard',
    career: [
      { name: 'Perugia', years: '1995-1997' },
      { name: 'Rangers', years: '1997-1998' },
      { name: 'Salernitana', years: '1998-1999' },
      { name: 'AC Milan', years: '1999-2012' }
    ]
  },
  {
    id: '41',
    name: 'Edgar Davids',
    nationality: 'Olanda',
    position: 'Centrocampista',
    birthYear: 1973,
    difficulty: 'hard',
    career: [
      { name: 'Ajax', years: '1991-1996' },
      { name: 'AC Milan', years: '1996-1997' },
      { name: 'Juventus', years: '1997-2004' },
      { name: 'Barcelona', years: '2004-2005' },
      { name: 'Inter', years: '2005-2007' },
      { name: 'Tottenham', years: '2005-2006' },
      { name: 'Ajax', years: '2007-2008' },
      { name: 'Crystal Palace', years: '2010-2011' },
      { name: 'Barnet', years: '2012-2014' }
    ]
  },
  {
    id: '42',
    name: 'Juan Román Riquelme',
    nationality: 'Argentina',
    position: 'Trequartista',
    birthYear: 1978,
    difficulty: 'hard',
    career: [
      { name: 'Argentinos Juniors', years: '1996-1997' },
      { name: 'Boca Juniors', years: '1997-2002' },
      { name: 'Barcelona', years: '2002-2003' },
      { name: 'Villarreal', years: '2003-2007' },
      { name: 'Boca Juniors', years: '2007-2014' }
    ]
  },
  {
    id: '43',
    name: 'Patrick Vieira',
    nationality: 'Francia',
    position: 'Centrocampista',
    birthYear: 1976,
    difficulty: 'hard',
    career: [
      { name: 'Cannes', years: '1993-1995' },
      { name: 'AC Milan', years: '1995-1996' },
      { name: 'Arsenal', years: '1996-2005' },
      { name: 'Juventus', years: '2005-2010' },
      { name: 'Inter', years: '2006-2010' },
      { name: 'Manchester City', years: '2010-2011' }
    ]
  },
  {
    id: '44',
    name: 'Michael Ballack',
    nationality: 'Germania',
    position: 'Centrocampista',
    birthYear: 1976,
    difficulty: 'hard',
    career: [
      { name: 'Chemnitzer FC', years: '1995-1997' },
      { name: 'Kaiserslautern', years: '1997-1999' },
      { name: 'Bayer Leverkusen', years: '1999-2002' },
      { name: 'Bayern Monaco', years: '2002-2006' },
      { name: 'Chelsea', years: '2006-2010' },
      { name: 'Bayer Leverkusen', years: '2010-2012' }
    ]
  },
  {
    id: '45',
    name: 'Rui Costa',
    nationality: 'Portogallo',
    position: 'Trequartista',
    birthYear: 1972,
    difficulty: 'hard',
    career: [
      { name: 'Benfica', years: '1990-1994' },
      { name: 'Fiorentina', years: '1994-2001' },
      { name: 'AC Milan', years: '2001-2006' },
      { name: 'Benfica', years: '2006-2008' }
    ]
  },
  {
    id: '46',
    name: 'Javier Zanetti',
    nationality: 'Argentina',
    position: 'Difensore',
    birthYear: 1973,
    difficulty: 'hard',
    career: [
      { name: 'Talleres', years: '1991-1993' },
      { name: 'Banfield', years: '1993-1995' },
      { name: 'Inter', years: '1995-2014' }
    ]
  },
  {
    id: '47',
    name: 'Pavel Nedvěd',
    nationality: 'Repubblica Ceca',
    position: 'Centrocampista',
    birthYear: 1972,
    difficulty: 'hard',
    career: [
      { name: 'Dukla Praha', years: '1990-1992' },
      { name: 'Sparta Praha', years: '1992-1996' },
      { name: 'Lazio', years: '1996-2001' },
      { name: 'Juventus', years: '2001-2009' }
    ]
  },
  {
    id: '48',
    name: 'Fernando Hierro',
    nationality: 'Spagna',
    position: 'Difensore',
    birthYear: 1968,
    difficulty: 'hard',
    career: [
      { name: 'Valladolid', years: '1987-1989' },
      { name: 'Real Madrid', years: '1989-2003' },
      { name: 'Al-Rayyan', years: '2003-2005' },
      { name: 'Bolton Wanderers', years: '2004-2005' }
    ]
  },
  {
    id: '49',
    name: 'Roberto Carlos',
    nationality: 'Brasile',
    position: 'Difensore',
    birthYear: 1973,
    difficulty: 'hard',
    career: [
      { name: 'União São João', years: '1991-1993' },
      { name: 'Atlético Mineiro', years: '1993-1995' },
      { name: 'Palmeiras', years: '1995-1996' },
      { name: 'Inter', years: '1995-1996' },
      { name: 'Real Madrid', years: '1996-2007' },
      { name: 'Fenerbahçe', years: '2007-2009' },
      { name: 'Corinthians', years: '2010-2012' },
      { name: 'Anzhi Makhachkala', years: '2011-2012' },
      { name: 'Delhi Dynamos FC', years: '2014-2015' }
    ]
  },
  {
    id: '50',
    name: 'Fabio Cannavaro',
    nationality: 'Italia',
    position: 'Difensore',
    birthYear: 1973,
    difficulty: 'hard',
    career: [
      { name: 'Napoli', years: '1991-1995' },
      { name: 'Parma', years: '1995-2002' },
      { name: 'Inter', years: '2002-2004' },
      { name: 'Juventus', years: '2004-2009' },
      { name: 'Real Madrid', years: '2006-2009' },
      { name: 'Al-Ahli', years: '2009-2010' }
    ]
  }
];

// Retro players (careers ending by 2015)
const retroPlayers: Player[] = [
  {
    id: 'retro-1',
    name: 'Paolo Maldini',
    nationality: 'Italia',
    position: 'Difensore',
    birthYear: 1968,
    difficulty: 'easy',
    isRetro: true,
    curiosity: 'Ha giocato per 25 anni con la stessa maglia del Milan, record assoluto.',
    career: [
      { name: 'Milan', years: '1984-2009' }
    ]
  },
  {
    id: 'retro-2',
    name: 'Zinedine Zidane',
    nationality: 'Francia',
    position: 'Centrocampista',
    birthYear: 1972,
    difficulty: 'easy',
    isRetro: true,
    curiosity: 'Ha vinto il Pallone d\'Oro nel 1998, anno in cui vinse anche i Mondiali.',
    career: [
      { name: 'Cannes', years: '1989-1992' },
      { name: 'Bordeaux', years: '1992-1996' },
      { name: 'Juventus', years: '1996-2001' },
      { name: 'Real Madrid', years: '2001-2006' }
    ]
  },
  {
    id: 'retro-3',
    name: 'Ronaldinho',
    nationality: 'Brasile',
    position: 'Attaccante',
    birthYear: 1980,
    difficulty: 'easy',
    isRetro: true,
    curiosity: 'È stato il primo giocatore a ricevere una standing ovation al Santiago Bernabéu da tifoso avversario.',
    career: [
      { name: 'Grêmio', years: '1998-2001' },
      { name: 'Paris Saint-Germain', years: '2001-2003' },
      { name: 'Barcelona', years: '2003-2008' },
      { name: 'Milan', years: '2008-2011' },
      { name: 'Flamengo', years: '2011-2012' },
      { name: 'Atlético Mineiro', years: '2012-2014' },
      { name: 'Querétaro', years: '2014-2015' }
    ]
  },
  {
    id: 'retro-4',
    name: 'Andrea Pirlo',
    nationality: 'Italia',
    position: 'Centrocampista',
    birthYear: 1979,
    difficulty: 'medium',
    isRetro: true,
    curiosity: 'È considerato uno dei migliori registi di tutti i tempi, maestro dei passaggi lunghi.',
    career: [
      { name: 'Brescia', years: '1995-1998' },
      { name: 'Inter', years: '1998-1999' },
      { name: 'Reggina', years: '1999-2000' },
      { name: 'Brescia', years: '2000-2001' },
      { name: 'Milan', years: '2001-2011' },
      { name: 'Juventus', years: '2011-2015' }
    ]
  },
  {
    id: 'retro-5',
    name: 'Steven Gerrard',
    nationality: 'Inghilterra',
    position: 'Centrocampista',
    birthYear: 1980,
    difficulty: 'medium',
    isRetro: true,
    curiosity: 'Ha segnato 186 gol in 710 partite con il Liverpool, record per un centrocampista del club.',
    career: [
      { name: 'Liverpool', years: '1998-2015' }
    ]
  },
  {
    id: 'retro-6',
    name: 'Xavi Hernandez',
    nationality: 'Spagna',
    position: 'Centrocampista',
    birthYear: 1980,
    difficulty: 'medium',
    isRetro: true,
    curiosity: 'Ha effettuato oltre 91% di passaggi riusciti nella sua carriera, uno dei più alti di sempre.',
    career: [
      { name: 'Barcelona', years: '1998-2015' }
    ]
  },
  {
    id: 'retro-7',
    name: 'Kaká',
    nationality: 'Brasile',
    position: 'Centrocampista',
    birthYear: 1982,
    difficulty: 'medium',
    isRetro: true,
    curiosity: 'È stato l\'ultimo giocatore a vincere il Pallone d\'Oro prima dell\'era Messi-Ronaldo.',
    career: [
      { name: 'São Paulo', years: '2001-2003' },
      { name: 'Milan', years: '2003-2009' },
      { name: 'Real Madrid', years: '2009-2013' },
      { name: 'Milan', years: '2013-2014' },
      { name: 'New York City FC', years: '2014' },
      { name: 'São Paulo', years: '2014-2015' }
    ]
  },
  {
    id: 'retro-8',
    name: 'Didier Drogba',
    nationality: 'Costa d\'Avorio',
    position: 'Attaccante',
    birthYear: 1978,
    difficulty: 'medium',
    isRetro: true,
    curiosity: 'Ha segnato in 4 finali di FA Cup consecutive, record imbattuto.',
    career: [
      { name: 'Le Mans', years: '1999-2002' },
      { name: 'Guingamp', years: '2002-2003' },
      { name: 'Marseille', years: '2003-2004' },
      { name: 'Chelsea', years: '2004-2012' },
      { name: 'Shanghai Shenhua', years: '2012-2013' },
      { name: 'Galatasaray', years: '2013-2014' },
      { name: 'Chelsea', years: '2014-2015' }
    ]
  },
  {
    id: 'retro-9',
    name: 'Philipp Lahm',
    nationality: 'Germania',
    position: 'Difensore',
    birthYear: 1983,
    difficulty: 'hard',
    isRetro: true,
    curiosity: 'È stato capitano in tutte le finali vinte: Mondiale 2014, Champions 2013, 8 Bundesliga.',
    career: [
      { name: 'Bayern Munich', years: '2002-2004' },
      { name: 'Stuttgart', years: '2003-2005' },
      { name: 'Bayern Munich', years: '2005-2017' }
    ]
  },
  {
    id: 'retro-10',
    name: 'Arjen Robben',
    nationality: 'Olanda',
    position: 'Attaccante',
    birthYear: 1984,
    difficulty: 'hard',
    isRetro: true,
    curiosity: 'Il suo "taglio verso l\'interno" dal lato destro è diventato un marchio di fabbrica iconico.',
    career: [
      { name: 'Groningen', years: '2000-2002' },
      { name: 'PSV', years: '2002-2004' },
      { name: 'Chelsea', years: '2004-2007' },
      { name: 'Real Madrid', years: '2007-2009' },
      { name: 'Bayern Munich', years: '2009-2019' }
    ]
  }
];

export const getPlayersByDifficulty = (difficulty: 'easy' | 'medium' | 'hard'): Player[] => {
  return players.filter(player => player.difficulty === difficulty);
};

export const getRetroPlayersByDifficulty = (difficulty: 'easy' | 'medium' | 'hard'): Player[] => {
  return retroPlayers.filter(player => player.difficulty === difficulty);
};

export const getRandomPlayer = (difficulty: 'easy' | 'medium' | 'hard'): Player => {
  const filteredPlayers = getPlayersByDifficulty(difficulty);
  return filteredPlayers[Math.floor(Math.random() * filteredPlayers.length)];
};

export const getRandomRetroPlayer = (difficulty: 'easy' | 'medium' | 'hard'): Player => {
  const filteredPlayers = getRetroPlayersByDifficulty(difficulty);
  return filteredPlayers[Math.floor(Math.random() * filteredPlayers.length)];
};