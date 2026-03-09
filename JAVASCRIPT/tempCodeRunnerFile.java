import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.Scanner;
import org.json.JSONObject;

public class CurrencyConverter {

    private static final String API_KEY = "YOUR_API_KEY";
    private static final String API_URL = "http://api.currencylayer.com/live?access_key=" + API_KEY;

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

       
        System.out.println("Available currencies: USD, EUR, GBP, INR, AUD, CAD, SGD, JPY, CNY");
        System.out.print("Enter the base currency: ");
        String baseCurrency = scanner.next().toUpperCase();

        System.out.print("Enter the target currency: ");
        String targetCurrency = scanner.next().toUpperCase();

        System.out.print("Enter the amount to convert: ");
        double amount = scanner.nextDouble();

        try {
            double exchangeRate = getExchangeRate(baseCurrency, targetCurrency);
            double convertedAmount = amount * exchangeRate;
            System.out.printf("%.2f %s = %.2f %s%n", amount, baseCurrency, convertedAmount, targetCurrency);
        } catch (Exception e) {
            System.out.println("Error: " + e.getMessage());
        }

        scanner.close();
    }

    private static double getExchangeRate(String baseCurrency, String targetCurrency) throws Exception {
        String requestUrl = API_URL + "&currencies=" + targetCurrency + "&source=" + baseCurrency;
        URL url = new URL(requestUrl);
        HttpURLConnection connection = (HttpURLConnection) url.openConnection();
        connection.setRequestMethod("GET");

        BufferedReader reader = new BufferedReader(new InputStreamReader(connection.getInputStream()));
        StringBuilder response = new StringBuilder();
        String line;
        while ((line = reader.readLine()) != null) {
            response.append(line);
        }
        reader.close();

        JSONObject jsonResponse = new JSONObject(response.toString());
        if (!jsonResponse.getBoolean("success")) {
            throw new Exception("Failed to fetch exchange rate");
        }

        JSONObject quotes = jsonResponse.getJSONObject("quotes");
        String key = baseCurrency + targetCurrency;
        return quotes.getDouble(key);
    }
}
