#include <stdio.h>
#include <stdlib.h>
#include <time.h>

#define N 6

void print_board(int a[]) {
    printf("\n");
    for (int i = 0; i < N; i++) {
        printf("[%d] ", a[i]);
        if ((i + 1) % 3 == 0)
            printf("\n");
    }
}

int is_solved(int a[]) {
    for (int i = 0; i < N; i++)
        if (a[i] != i + 1)
            return 0;
    return 1;
}

void shuffle(int a[]) {
    for (int i = N - 1; i > 0; i--) {
        int j = rand() % (i + 1);
        int t = a[i];
        a[i] = a[j];
        a[j] = t;
    }
}

int main() {
    int board[N];
    for (int i = 0; i < N; i++)
        board[i] = i + 1;

    srand((unsigned)time(NULL));
    shuffle(board);

    printf("Simple 6-tile console puzzle (swap tiles to order 1..6)\n");
    printf("Enter positions as two numbers 1-6 (e.g., '2 5') to swap. Type 0 0 to quit.\n");

    while (1) {
        print_board(board);

        if (is_solved(board)) {
            printf("\n🎉 Congratulations — puzzle solved!\n");
            break;
        }

        int x, y;
        printf("Enter two positions to swap: ");
        if (scanf("%d %d", &x, &y) != 2) {
            printf("Invalid input. Exiting.\n");
            break;
        }

        if (x == 0 && y == 0) {
            printf("Quitting.\n");
            break;
        }

        if (x < 1 || x > N || y < 1 || y > N) {
            printf("Positions must be between 1 and %d.\n", N);
            continue;
        }

        if (x == y) {
            printf("Both positions are the same — no swap performed.\n");
            continue;
        }

        // Perform swap
        int temp = board[x - 1];
        board[x - 1] = board[y - 1];
        board[y - 1] = temp;
    }

    return 0;
}
