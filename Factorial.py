num = int(input("Enter a number: "))
factorial = 1
for i in range(1, num + 1):
    factorial *= i
print(f"The factorial of {num} is {factorial}")

number = int(input("Enter another number: "))
if number <1:
    print("Neither prime nor composite")
else:
    for i in range(2, number):
        if number % i == 0:
            print(f"{number} is not a prime number")
            break
    else:
        print(f"{number} is a prime number")

numbr = 1
while numbr <= 10:
    print(numbr)
    numbr += 1

landmarks = {
    "Mount Elbrus": "Russia",
    "Mount Everest": "Nepal",
    "Kilimanjaro": "Tanzania",
    "Mount Fuji": "Japan"
}
print(landmarks)
