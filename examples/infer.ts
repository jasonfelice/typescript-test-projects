type Card = {
  id: number;
  name: string;
};

type Wins<T> = {
    list: number[];
    winner: T;
}

type ExtractWinner<T> =
  T extends { list: number[]; winner: infer W } ? W : never;  //  gets the winner type from Wins<T>

type Winner = Wins<Card>; // Winner is Wins<Card>

type WinnerType = ExtractWinner<Winner>; // WinnerType is Card
