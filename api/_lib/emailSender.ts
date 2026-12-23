export interface Email {
  subject: string;
  text: string;
  replyTo: string;
}

export interface EmailSender {
  send(email: Email): Promise<void>;
}
