#include <stdio.h>
#include <stdlib.h>
#include <inttypes.h>
#include <assert.h>
#include <string.h>
#include <math.h>
extern uint64_t NAM_unleashed(uint64_t* rules, char* content, uint16_t length);
int main(void) {
  char template_1[] = "change me please, bros , I can' wait";
  char replace_1[] = "I changed you";
  size_t length_template_1 = strlen(template_1);
  size_t length_replace_1 = strlen(replace_1);
  uint64_t template_1_mask = (1 <<  ( length_template_1 % 16)) - 1;
  uint64_t simd_blocks = ceil(length_template_1 / 16.0);
  //using VLA
  size_t size = (size_t) simd_blocks;
  uint64_t masks[size];
  if(size == 1){
    masks[0] = template_1_mask;
  }else {
    for (int i=0;i < size -1;i++ )
      {
	masks[i] =0xFFFF;
	
      }
    masks[size -1 ] = template_1_mask;
    }
  
  uint64_t rules_tape[6] = {(uint64_t) template_1,length_template_1,(uint64_t)masks,(uint64_t) replace_1 ,length_replace_1, simd_blocks};
  char content[] = "Brothers in arms, change me please, bros , I can' wait for this happy momment";
  printf("number of simd blcoks %lu\n", rules_tape[5]);
  
  uint64_t content_length =  strlen(content);
  uint64_t r = NAM_unleashed(rules_tape, content, content_length);
  printf("r is %lu\n", r);
  assert(r == 1);
  return 0;


}
 
