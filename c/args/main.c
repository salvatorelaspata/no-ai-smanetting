#include <stdio.h>

int main(int argc, char* argv[]) {
  printf("Hello %i\n", argc);
  for (int i = 0; i < argc; i++) {
    printf("args: %s\n", argv[i]);
  }
  return 1;
}