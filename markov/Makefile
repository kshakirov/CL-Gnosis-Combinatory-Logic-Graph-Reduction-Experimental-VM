
CC = gcc
AS = gcc
CFLAGS = -Wall -O2 -g
LDFLAGS =

ETUDE1_TARGET = etude1
ETUDE1_OBJS = etude1.o markov.o
ETUDE2_TARGET = etude2
ETUDE2_OBJS = etude2.o markov.o

all: $(ETUDE1_TARGET) $(ETUDE2_TARGET)

$(ETUDE1_TARGET): $(ETUDE1_OBJS)
	$(CC) $(LDFLAGS) -o $@ $^

etude1.o: etude1.c
	$(CC) $(CFLAGS) -c -o $@ $<

markov.o: markov.S
	$(AS) -c -o $@ $<

$(ETUDE2_TARGET): $(ETUDE2_OBJS)
	$(CC) $(LDFLAGS) -o $@ $^

etude2.o: etude2.c
	$(CC) $(CFLAGS) -c -o $@ $<

clean:
	rm -f $(ETUDE1_OBJS) $(ETUDE1_TARGET) $(ETUDE2_OBJS) $(ETUDE2_TARGET) main.o markov

.PHONY: all clean
