#include <stdio.h>
#include <stdlib.h>
#include <inttypes.h>
#include <assert.h>
#include <string.h>
extern uint64_t NAM_unleashed(uint64_t* rules, char* content, uint16_t length);
int main(void) {
  char template_1[] = "change me please, bros , I can' wait";
  char replace_1[] = "I changed you";
  size_t length_template_1 = strlen(template_1);
  size_t length_replace_1 = strlen(replace_1);
  uint64_t template_1_mask = (1 <<  length_template_1) - 1;
  uint64_t rules_tape[5] = {(uint64_t) template_1,length_template_1,template_1_mask,(uint64_t) replace_1 ,length_replace_1};
  char content[] = "Brothers in arms, change me please, bros , I can' wait for this happy momment";
  uint64_t content_length =  strlen(content);
  uint64_t r = NAM_unleashed(rules_tape, content, content_length);
  printf("r is %lu\n", r);
  assert(r == 0);
  return 0;


}
 
