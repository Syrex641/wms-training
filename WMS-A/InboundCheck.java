import java.net.*;
import java.io.IOException;

// 仅访问本机开发端口，不读取账号、密码或业务数据。
public class InboundCheck {
    static boolean valid(String s) {
        return s.matches("[A-Z][0-9]{2}-[0-9]{2}-[0-9]{2}");
    }

    public static void main(String[] args) {
        if (!valid("A01-02-03") || valid("A01-2"))
            throw new AssertionError("样例校验失败");
        System.out.println("PASS Inbound sample checks");
        if (args.length > 0 && args[0].equals("--test")) return;
        for (int port : new int[]{8080,3306,6379}) {
            try (Socket socket = new Socket()) {
                socket.connect(new InetSocketAddress("127.0.0.1", port), 800);
                System.out.println(port + " reachable");
            } catch (IOException ex) {
                System.out.println(port + " unavailable");
            }
        }
    }
}
