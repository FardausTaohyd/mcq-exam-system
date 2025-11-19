---
description: How to run the project online using GitHub Codespaces
---

# Run Online with GitHub Codespaces

Running online is the easiest way to avoid installation issues. We will use **GitHub Codespaces**.

## Step 1: Put your code on GitHub
1.  Log in to [GitHub.com](https://github.com/).
2.  Click the **+** icon in the top right and select **New repository**.
3.  Name it `mcq-exam-system` and click **Create repository**.
4.  Copy the commands under "…or push an existing repository from the command line".
5.  Run those commands in your local terminal (inside the `mcq-exam-system` folder). They will look like this:
    ```bash
    git remote add origin https://github.com/YOUR_USERNAME/mcq-exam-system.git
    git branch -M main
    git push -u origin main
    ```

## Step 2: Open in Codespaces
1.  Go to your new repository page on GitHub.
2.  Click the green **<> Code** button.
3.  Click the **Codespaces** tab.
4.  Click **Create codespace on main**.

## Step 3: Run the App
Once the online editor loads (it looks just like VS Code):

1.  **Start the Backend**:
    Open the terminal (Ctrl+`) and run:
    ```bash
    cd backend
    npm install
    npx prisma migrate dev --name init
    npm run start:dev
    ```

2.  **Start the Frontend**:
    Click the **+** icon to open a second terminal and run:
    ```bash
    cd frontend
    npm install
    npm run dev
    ```

3.  **View the App**:
    A popup will appear saying "Your application is running on port 3000". Click **Open in Browser**.
