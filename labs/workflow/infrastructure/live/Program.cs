var builder = WebApplication.CreateBuilder(args);
if (Environment.GetEnvironmentVariable("HIDE") == "1")
    builder.WebHost.ConfigureKestrel(options => options.AddServerHeader = false);
var app = builder.Build();
app.MapGet("/", () => Results.Content("<main>Directory</main>", "text/html"));
app.Run();
