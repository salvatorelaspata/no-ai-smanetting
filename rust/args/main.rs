use std::env;

fn main() {
    let args: Vec<String> = env::args().collect();
    // args[0] = nome del programma
    // args[1] = primo argomento
    println!("Ciao {}", args.len());
}
