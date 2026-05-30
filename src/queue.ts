type Message = {
  userId: string;
  messageId: string;
  content: string;
};

const queue: Message[] = [];

export function enqueueMessage(message: Message) {
  queue.push(message);
}

export function dequeueMessage(): Message | undefined {
  return queue.shift();
}