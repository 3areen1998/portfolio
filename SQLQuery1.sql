create database usersDB

use usersDB

CREATE TABLE users (
    id INT IDENTITY(1,1) PRIMARY KEY,
    username NVARCHAR(255) NOT NULL UNIQUE,
    password NVARCHAR(255) NOT NULL
);        


Go
CREATE OR ALTER PROCEDURE getUserByUsername
    @username NVARCHAR(255)
AS
BEGIN
    SELECT id, username, password
    FROM users
    WHERE username = @username;
END
        

go
CREATE OR ALTER PROCEDURE addUsers
    @username NVARCHAR(255),
    @password NVARCHAR(255)
AS
BEGIN
    INSERT INTO users (username, password)
    VALUES (@username, @password);
END
        
CREATE Table orders

		

		INSERT INTO usersDB (username, password)
        VALUES (N'areen', N'123456');

		SELECT *
        FROM usersDB
        WHERE username = @username AND password = @password;

		SELECT * FROM usersDB.dbo.users;


